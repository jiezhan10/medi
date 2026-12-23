"use client";

import { asset, musicUrl, sessionUrl, type Minutes, type MusicId, type Topic, type Voice } from "./guided";
import { FADE } from "./audio-fades";
import { Fader } from "./fader";
import { Track } from "./track";

export interface SessionSnapshot {
  time: number;
  duration: number;
  playing: boolean;
  ended: boolean;
  loading: boolean;
  error: boolean;
}

/**
 * Plays a guided session: one <audio> element with the spoken track and a looping Track with the music.
 * Plain <audio> elements keep playing with the screen locked and get lock-screen controls via Media Session.
 * It must be created and started from a click handler, so mobile browsers allow the sound.
 *
 * Fades (design system K21, constants in lib/audio-fades.ts):
 *   start  music in over 3 s, the voice starts about 3 s later with no fade
 *   end    music out over the last 10 s, finishing exactly when the voice ends
 *   pause  everything out in 0.3 s, back in 0.3 s on resume
 *   skip   music keeps looping, the voice dips and returns within 0.3 s
 *   close  everything out over 1 s, then stops
 */
export class GuidedSession {
  readonly voice: HTMLAudioElement;
  private voiceFader: Fader;
  private music: Track | null;
  private listeners = new Set<() => void>();
  private snap: SessionSnapshot;
  private musicLevel: number;
  private listened = 0;
  private lastTick = 0;
  private delayTimer: number | null = null;
  private delayStartedAt = 0;
  private delayLeft = 0;
  private fadingOut = false;
  private unlocking = false;
  private destroyed = false;

  constructor(
    readonly topic: Topic,
    readonly minutes: Minutes,
    voiceId: Voice,
    musicId: MusicId | "none",
    musicVolume: number,
  ) {
    this.voice = new Audio(sessionUrl(topic.id, minutes, voiceId));
    this.voice.preload = "auto";
    this.voiceFader = new Fader(this.voice, 1);
    this.musicLevel = musicVolume;
    this.music = musicId === "none" ? null : new Track(musicUrl(musicId), { base: musicVolume });
    this.snap = { time: 0, duration: minutes * 60, playing: false, ended: false, loading: true, error: false };

    const v = this.voice;
    v.addEventListener("timeupdate", this.onTime);
    v.addEventListener("playing", () => this.set({ playing: true, loading: false }));
    v.addEventListener("pause", () => {
      if (this.unlocking || this.destroyed) return;
      // Paused by the system (a call, another app) rather than by us: stay paused, never resume by ourselves.
      if (!this.voice.ended && this.snap.playing && this.delayTimer === null) {
        this.music?.pause(FADE.interruption);
      }
      this.set({ playing: this.delayTimer !== null });
    });
    v.addEventListener("waiting", () => this.set({ loading: true }));
    v.addEventListener("canplay", () => this.set({ loading: false }));
    v.addEventListener("loadedmetadata", () => Number.isFinite(v.duration) && this.set({ duration: v.duration }));
    v.addEventListener("ended", this.onEnded);
    v.addEventListener("error", () => this.set({ error: true, loading: false, playing: false }));
  }

  get snapshot() {
    return this.snap;
  }

  /** Seconds actually listened, for the progress log. */
  get listenedSeconds() {
    return this.listened;
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  private set(patch: Partial<SessionSnapshot>) {
    this.snap = { ...this.snap, ...patch };
    this.listeners.forEach((l) => l());
  }

  private onTime = () => {
    const t = this.voice.currentTime;
    const dt = t - this.lastTick;
    if (dt > 0 && dt < 2) this.listened += dt;
    this.lastTick = t;
    this.set({ time: t });
    this.updatePosition();
    this.watchEnd(t);
  };

  /** The music fades out over the last seconds so that it ends exactly when the voice ends. */
  private watchEnd(t: number) {
    const d = this.snap.duration;
    if (!this.music || !Number.isFinite(d) || d <= 0) return;
    const left = d - t;
    if (!this.fadingOut && left <= FADE.meditate.musicOut && left > 0.2 && !this.voice.paused) {
      this.fadingOut = true;
      this.music.scheduleFadeOut(0, left);
    } else if (this.fadingOut && left > FADE.meditate.musicOut + 0.5) {
      // Jumped back before the last seconds: the music returns.
      this.fadingOut = false;
      this.music.fadeIn(FADE.meditate.resume);
    }
  }

  private onEnded = () => {
    this.set({ ended: true, playing: false, time: this.snap.duration });
    this.music?.stop(0.2);
  };

  start() {
    this.lastTick = 0;
    const withMusic = this.music !== null;
    if (this.music) this.music.play(FADE.meditate.musicIn);
    this.setupMediaSession();
    if (!withMusic || FADE.meditate.voiceDelay <= 0) {
      void this.voice.play().catch(() => this.set({ playing: false, loading: false }));
      return;
    }
    // The voice starts about 3 s after the music. The browser only allows sound inside the tap, so the element
    // is "unlocked" now (a play and an immediate pause) and starts for real after the delay.
    this.unlocking = true;
    this.voiceFader.set(0);
    this.voice.muted = true; // iOS ignores audio.volume, so mute the unlock blip instead
    void this.voice
      .play()
      .then(() => this.voice.pause())
      .catch(() => {})
      .finally(() => {
        this.voice.muted = false;
        this.voice.currentTime = 0;
        window.setTimeout(() => (this.unlocking = false), 0);
      });
    this.set({ playing: true, loading: false });
    this.delayLeft = FADE.meditate.voiceDelay;
    this.armVoiceDelay();
  }

  private armVoiceDelay() {
    this.clearDelay();
    this.delayStartedAt = performance.now();
    this.delayTimer = window.setTimeout(() => {
      this.delayTimer = null;
      this.delayLeft = 0;
      this.unlocking = false;
      this.voiceFader.set(1);
      void this.voice.play().catch(() => this.set({ playing: false }));
    }, this.delayLeft * 1000);
  }

  private clearDelay() {
    if (this.delayTimer !== null) window.clearTimeout(this.delayTimer);
    this.delayTimer = null;
  }

  play() {
    if (this.snap.ended) return;
    this.fadingOut = false; // the closing fade of the music is set up again if we are in the last 10 s
    this.lastTick = this.voice.currentTime;
    this.voiceFader.fadeTo(1, FADE.meditate.resume);
    if (this.delayLeft > 0) {
      this.set({ playing: true });
      this.armVoiceDelay();
    } else void this.voice.play().catch(() => {});
    this.music?.play(FADE.meditate.resume);
  }

  /** Pause: everything fades out in 0.3 s, then stops. */
  pause() {
    if (this.delayTimer !== null) {
      this.delayLeft = Math.max(0, this.delayLeft - (performance.now() - this.delayStartedAt) / 1000);
      this.clearDelay();
      this.set({ playing: false });
    } else {
      this.voiceFader.fadeTo(0, FADE.meditate.pause);
      if (FADE.meditate.pause <= 0) this.voice.pause();
      else
        window.setTimeout(() => {
          if (this.voiceFader.level === 0 && !this.destroyed) this.voice.pause();
        }, FADE.meditate.pause * 1000 + 30);
    }
    this.music?.pause(FADE.meditate.pause);
  }

  toggle() {
    if (this.snap.playing) this.pause();
    else this.play();
  }

  seek(seconds: number) {
    const d = this.snap.duration;
    const t = Math.max(0, Math.min(d - 0.5, seconds));
    this.voice.currentTime = t;
    this.lastTick = t;
    if (this.snap.ended && t < d - 1) this.set({ ended: false });
    this.set({ time: t });
  }

  /** -15 / +15: the music keeps looping, the voice dips and returns around the jump (0.3 s in all). */
  skip(delta: number) {
    const half = FADE.meditate.skip / 2;
    if (this.voice.paused) {
      this.seek(this.voice.currentTime + delta);
      return;
    }
    this.voiceFader.fadeTo(0, half, "out");
    window.setTimeout(() => {
      if (this.destroyed) return;
      this.seek(this.voice.currentTime + delta);
      this.voiceFader.fadeTo(1, half, "in");
    }, half * 1000);
  }

  setMusicVolume(v: number) {
    this.musicLevel = v;
    this.music?.setBase(v);
  }

  get hasMusic() {
    return this.music !== null;
  }

  /** Close with X: everything fades out over 1 s, then stops. `done` runs when it is silent. */
  fadeOutAndDestroy(done?: () => void) {
    if (this.destroyed) return;
    this.clearDelay();
    const s = FADE.meditate.close;
    this.voiceFader.fadeTo(0, s);
    this.music?.stop(s);
    window.setTimeout(() => {
      this.destroy();
      done?.();
    }, s * 1000 + 60);
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    this.clearDelay();
    this.voice.pause();
    this.music?.destroy();
    this.voice.removeAttribute("src");
    this.voice.load();
    this.listeners.clear();
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = null;
      for (const a of ["play", "pause", "seekbackward", "seekforward", "seekto"] as MediaSessionAction[]) {
        try {
          navigator.mediaSession.setActionHandler(a, null);
        } catch {
          // Unsupported action.
        }
      }
    }
  }

  private setupMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const ms = navigator.mediaSession;
    ms.metadata = new MediaMetadata({
      title: `${this.topic.title} · ${this.minutes} minutes`,
      artist: "Fieldnote",
      album: "Guided meditation",
      artwork: [
        { src: new URL(asset(this.topic.image), location.href).href, sizes: "960x717", type: "image/webp" },
        { src: new URL(asset("icons/icon-512.png"), location.href).href, sizes: "512x512", type: "image/png" },
      ],
    });
    const handlers: [MediaSessionAction, MediaSessionActionHandler][] = [
      ["play", () => this.play()],
      ["pause", () => this.pause()],
      ["seekbackward", () => this.skip(-15)],
      ["seekforward", () => this.skip(15)],
      ["seekto", (d) => d.seekTime !== undefined && this.seek(d.seekTime)],
    ];
    for (const [a, h] of handlers) {
      try {
        ms.setActionHandler(a, h);
      } catch {
        // Unsupported action.
      }
    }
  }

  private updatePosition() {
    if (!("mediaSession" in navigator) || !navigator.mediaSession.setPositionState) return;
    const d = this.snap.duration;
    if (!Number.isFinite(d) || d <= 0) return;
    try {
      navigator.mediaSession.setPositionState({ duration: d, position: Math.min(this.voice.currentTime, d), playbackRate: 1 });
    } catch {
      // Ignore invalid states while seeking.
    }
  }
}
