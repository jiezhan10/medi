"use client";

import { audioContext } from "./audio";
import { USE_WEB_AUDIO_GAIN } from "./audio-fades";

// Eased fades for one <audio> element. The element is routed through a Web Audio GainNode, because
// audio.volume cannot be set on iPhone and linearRampToValueAtTime is linear. Curves are precomputed:
//   ease  : ease-in-out, for a single fade
//   in    : equal-power, the rising half of a crossfade (sin)
//   out   : equal-power, the falling half of a crossfade (cos)
export type Shape = "ease" | "in" | "out";

const POINTS = 96;
const shapes: Record<Shape, (x: number) => number> = {
  ease: (x) => (1 - Math.cos(Math.PI * x)) / 2,
  in: (x) => Math.sin((Math.PI / 2) * x),
  out: (x) => 1 - Math.cos((Math.PI / 2) * x),
};

function curve(from: number, to: number, shape: Shape) {
  const f = shapes[shape];
  const v = new Float32Array(POINTS);
  for (let i = 0; i < POINTS; i++) v[i] = from + (to - from) * f(i / (POINTS - 1));
  return v;
}

interface Ramp {
  from: number;
  to: number;
  shape: Shape;
  start: number; // audio clock, seconds
  dur: number;
}

function levelOf(r: Ramp, now: number) {
  const x = r.dur <= 0 ? 1 : (now - r.start) / r.dur;
  if (x <= 0) return r.from;
  if (x >= 1) return r.to;
  return r.from + (r.to - r.from) * shapes[r.shape](x);
}

export class Fader {
  private node: GainNode | null = null;
  private ctx: AudioContext | null = null;
  /** The user's level (music volume). The fade level is multiplied by it. */
  private base = 1;
  /** Where the fade level is heading (or rests). */
  private fade = 0;
  private timer: number | null = null;
  /** The ramp in progress and a fade-out scheduled for later. Kept here because AudioParam.value does not follow a scheduled curve in every browser. */
  private ramp: Ramp | null = null;
  private pending: Ramp | null = null;

  constructor(readonly el: HTMLAudioElement, initialFade = 0) {
    this.fade = initialFade;
    if (USE_WEB_AUDIO_GAIN) {
      try {
        this.ctx = audioContext();
        const src = this.ctx.createMediaElementSource(el);
        this.node = this.ctx.createGain();
        this.node.gain.value = initialFade * this.base;
        src.connect(this.node).connect(this.ctx.destination);
        el.volume = 1;
      } catch {
        this.node = null;
        this.ctx = null;
      }
    }
    if (!this.node) el.volume = clamp01(initialFade * this.base);
  }

  get level() {
    return this.fade;
  }

  /** Set the user's level now (for example the music slider). A fade in progress carries on at the new level. */
  setBase(v: number) {
    this.base = clamp01(v);
    const ctx = this.ctx;
    if (ctx && (this.ramp || this.pending)) {
      const now = ctx.currentTime;
      const r = this.ramp;
      const p = this.pending;
      this.cancel();
      if (r && r.start + r.dur - now > 0.05) this.fadeTo(r.to, r.start + r.dur - now, r.shape, Math.max(0, r.start - now));
      else this.apply(this.fade);
      if (p && p.start + p.dur - now > 0.05) this.scheduleFadeOut(Math.max(0, p.start - now), p.dur, p.shape);
      return;
    }
    this.apply(this.fade);
  }

  /** Jump to a fade level with no ramp. */
  set(fade: number) {
    this.cancel();
    this.fade = clamp01(fade);
    this.apply(this.fade);
  }

  private apply(fade: number) {
    const v = clamp01(fade * this.base);
    if (this.node && this.ctx) {
      const p = this.node.gain;
      p.cancelScheduledValues(this.ctx.currentTime);
      p.setValueAtTime(v, this.ctx.currentTime);
    } else this.el.volume = v;
  }

  /** Where the fade level is right now, also in the middle of a ramp. */
  private current() {
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.pending && now >= this.pending.start) return levelOf(this.pending, now);
      if (this.ramp) return levelOf(this.ramp, now);
    }
    return this.fade;
  }

  private cancel() {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    this.ramp = null;
    this.pending = null;
  }

  /**
   * Ramp to `target` (0 to 1) over `seconds` with an eased curve, starting after `delay` seconds.
   * Replaces whatever was scheduled before.
   */
  fadeTo(target: number, seconds: number, shape: Shape = "ease", delay = 0) {
    const to = clamp01(target);
    const from = this.current();
    this.cancel();
    if (seconds <= 0 && delay <= 0) {
      this.fade = to;
      this.apply(to);
      return;
    }
    this.fade = to;
    if (this.node && this.ctx) {
      const p = this.node.gain;
      const t0 = this.ctx.currentTime;
      p.cancelScheduledValues(t0);
      p.setValueAtTime(from * this.base, t0);
      const start = t0 + Math.max(0, delay);
      this.ramp = { from, to, shape, start, dur: seconds };
      if (seconds <= 0) p.setValueAtTime(to * this.base, start);
      else p.setValueCurveAtTime(curve(from * this.base, to * this.base, shape), start, seconds);
      return;
    }
    // No Web Audio: step audio.volume along the same curve.
    const f = shapes[shape];
    const t0 = performance.now() + delay * 1000;
    this.timer = window.setInterval(() => {
      const x = Math.min(1, Math.max(0, (performance.now() - t0) / (seconds * 1000)));
      this.el.volume = clamp01((from + (to - from) * f(x)) * this.base);
      if (x >= 1) this.cancel();
    }, 50);
  }

  /**
   * Fade to silence over `seconds`, beginning after `delay` seconds, without disturbing a fade that is running now.
   * It is scheduled on the audio clock, so it still runs when timers are throttled with the screen off.
   */
  scheduleFadeOut(delay: number, seconds: number, shape: Shape = "ease") {
    if (!(this.node && this.ctx)) {
      window.setTimeout(() => this.fadeTo(0, seconds, shape), delay * 1000);
      return;
    }
    const now = this.ctx.currentTime;
    const start = now + Math.max(0, delay);
    const from = this.fade; // the level it will have reached by then
    this.pending = { from, to: 0, shape, start, dur: seconds };
    this.node.gain.setValueCurveAtTime(curve(from * this.base, 0, shape), start, Math.max(0.01, seconds));
  }
}

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}
