"use client";

import { FADE, USE_WEB_AUDIO_GAIN } from "./audio-fades";
import { Fader, type Shape } from "./fader";

/**
 * One looping sound (music, or a sleep sound) with eased fades.
 * Files that are not seamless get a crossfade at the loop point (K21): two elements take turns.
 * Synthesized sounds are seamless already (`seamless: true`) and use the native loop.
 */
export class Track {
  private a: Fader;
  private b: Fader | null = null;
  private cur: Fader;
  private xfading = false;
  private stopTimer: number | null = null;
  private xfade = false;
  private base: number;
  /** A fade-out scheduled for later (the sleep timer), carried over when the loop hands from one element to the other. */
  private outAt: { startMs: number; seconds: number } | null = null;

  constructor(private url: string, opts: { seamless?: boolean; base?: number } = {}) {
    this.base = opts.base ?? 1;
    const el = new Audio(url);
    el.preload = "auto";
    this.xfade = !opts.seamless && USE_WEB_AUDIO_GAIN;
    el.loop = !this.xfade;
    this.a = new Fader(el, 0);
    this.a.setBase(this.base);
    this.cur = this.a;
    if (this.xfade) {
      const el2 = new Audio(url);
      el2.preload = "auto";
      this.b = new Fader(el2, 0);
      this.b.setBase(this.base);
      el.addEventListener("timeupdate", this.watch);
      el2.addEventListener("timeupdate", this.watch);
    }
  }

  get paused() {
    return this.cur.el.paused;
  }

  private clearStop() {
    if (this.stopTimer !== null) window.clearTimeout(this.stopTimer);
    this.stopTimer = null;
  }

  private both(fn: (f: Fader) => void) {
    fn(this.a);
    if (this.b) fn(this.b);
  }

  private watch = (e: Event) => {
    if (!this.b || this.xfading) return;
    const el = e.target as HTMLAudioElement;
    if (el !== this.cur.el) return;
    const d = el.duration;
    const x = FADE.loopCrossfade;
    if (!Number.isFinite(d) || d < x * 3) return;
    if (d - el.currentTime > x + 0.35) return;
    // Start the next copy from the top while this one fades out.
    const next = this.cur === this.a ? this.b : this.a;
    const prev = this.cur;
    this.xfading = true;
    next.el.currentTime = 0;
    void next.el.play().catch(() => {});
    const o = this.outAt;
    const delay = o ? (o.startMs - Date.now()) / 1000 : Infinity;
    if (o && delay <= 0) {
      // The closing fade has begun already: the new copy joins it rather than starting at full level.
      next.fadeTo(0, Math.max(0.05, o.seconds + delay), "ease");
    } else {
      next.fadeTo(1, x, "in");
      if (o) next.scheduleFadeOut(Math.max(0, delay), o.seconds, "ease");
    }
    prev.fadeTo(0, x, "out");
    this.cur = next;
    window.setTimeout(() => {
      prev.el.pause();
      prev.el.currentTime = 0;
      this.xfading = false;
    }, x * 1000 + 100);
  };

  setBase(v: number) {
    this.base = v;
    this.both((f) => f.setBase(v));
  }

  /** Start (or resume) and fade in. */
  play(fadeIn: number, shape: Shape = "ease") {
    this.clearStop();
    this.outAt = null;
    void this.cur.el.play().catch(() => {});
    this.cur.fadeTo(1, fadeIn, shape);
  }

  /** Fade out, then pause. */
  pause(fadeOut: number) {
    this.clearStop();
    this.outAt = null;
    this.both((f) => f.fadeTo(0, fadeOut, "ease"));
    if (fadeOut <= 0) this.both((f) => f.el.pause());
    else this.stopTimer = window.setTimeout(() => this.both((f) => f.el.pause()), fadeOut * 1000 + 40);
  }

  /** Fade out, then stop and rewind. */
  stop(fadeOut: number, done?: () => void, shape: Shape = "ease") {
    this.clearStop();
    this.outAt = null;
    this.both((f) => f.fadeTo(0, fadeOut, shape));
    const finish = () => {
      this.both((f) => {
        f.el.pause();
        f.el.currentTime = 0;
      });
      done?.();
    };
    if (fadeOut <= 0) finish();
    else this.stopTimer = window.setTimeout(finish, fadeOut * 1000 + 40);
  }

  /** Schedule a fade-out on the audio clock to begin after `delay` seconds. */
  scheduleFadeOut(delay: number, seconds: number) {
    this.outAt = { startMs: Date.now() + delay * 1000, seconds };
    this.cur.scheduleFadeOut(delay, seconds, "ease");
  }

  /** Bring the level back up (used when a scheduled fade-out is cancelled). */
  fadeIn(seconds: number) {
    this.clearStop();
    this.outAt = null;
    this.cur.fadeTo(1, seconds, "ease");
  }

  /** Cut everything at once and release the files. */
  destroy() {
    this.clearStop();
    this.both((f) => {
      f.el.pause();
      f.el.removeAttribute("src");
      f.el.load();
    });
  }
}
