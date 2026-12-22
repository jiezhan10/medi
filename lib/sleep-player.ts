"use client";

import { useSyncExternalStore } from "react";
import { soundscapeUrl, setMediaSession, type SoundscapeId } from "./audio";
import { FADE } from "./audio-fades";
import { musicUrl, type MusicId } from "./guided";
import { SLEEP_SOUNDS, sleepSound, type SleepSoundId } from "./sleep-sounds";
import { addSession } from "./store";
import { Track } from "./track";
import { rememberSleepSoundStart, DEFAULTS } from "./choices";

// The Sleep sounds player (K17). One player for the whole app, so the sound keeps playing when you go back
// to the Sleep screen or the Practice tab (open decision 2: yes). Fades: constants in lib/audio-fades.ts.

export interface SleepState {
  sound: SleepSoundId | null;
  playing: boolean;
  timer: number; // minutes, 0 = no limit
  /** A finished session waiting for the plant flow (shown on the sounds screen). */
  finished: { title: string; seconds: number } | null;
}

let state: SleepState = { sound: null, playing: false, timer: DEFAULTS.sleepTimer, finished: null };
const listeners = new Set<() => void>();
function set(patch: Partial<SleepState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}
export function useSleepPlayer(): SleepState {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    () => state,
    () => state,
  );
}

let track: Track | null = null;
let endsAt: number | null = null; // when the sound is silent
let fadeBegun = false;
let poll: number | null = null;
let playedMs = 0; // listening time of the current sound
let resumedAt = 0;
let pausedLeftMs: number | null = null;

function trackFor(id: SleepSoundId): Track {
  const sc = SLEEP_SOUNDS.find((s) => s.id === id)!;
  return sc.group === "nature"
    ? new Track(soundscapeUrl(id as SoundscapeId), { seamless: true }) // synthesized loops are seamless already
    : new Track(musicUrl(id as MusicId));
}

function listenedSeconds() {
  return (playedMs + (state.playing ? performance.now() - resumedAt : 0)) / 1000;
}

function logCurrent() {
  const s = state.sound && sleepSound(state.sound);
  if (s) addSession("sleep", `Sleep: ${s.name}`, listenedSeconds());
}

function armTimer(msFromNow: number | null) {
  fadeBegun = false;
  endsAt = msFromNow === null ? null : Date.now() + msFromNow;
  scheduleFade();
  if (poll === null) poll = window.setInterval(check, 1000);
}

/** The fade-out is scheduled on the audio clock, so it still runs when timers are throttled with the screen off. */
function scheduleFade() {
  if (!track || endsAt === null) return;
  const toEnd = (endsAt - Date.now()) / 1000;
  const fade = Math.min(FADE.sleep.timerEnd, Math.max(0, toEnd));
  track.scheduleFadeOut(Math.max(0, toEnd - fade), fade);
  fadeBegun = true;
}

function check() {
  if (!state.playing || endsAt === null) return;
  if (Date.now() >= endsAt) finish();
}

function finish() {
  const s = state.sound && sleepSound(state.sound);
  const seconds = listenedSeconds();
  const sound = s;
  logCurrent();
  const t = track;
  track = null;
  t?.stop(0.1, () => t.destroy());
  clearPoll();
  endsAt = null;
  set({ sound: null, playing: false, finished: sound ? { title: `Sleep: ${sound.name}`, seconds } : null });
}

function clearPoll() {
  if (poll !== null) window.clearInterval(poll);
  poll = null;
}

function media(name: string) {
  setMediaSession(name, () => togglePlay(), () => togglePlay());
}

/** Tap a sound: start it, switch to it (2 s crossfade), or pause / resume it when it is the one playing. */
export function selectSound(id: SleepSoundId) {
  if (state.sound === id) {
    togglePlay();
    return;
  }
  const info = sleepSound(id)!;
  const old = track;
  const hadSound = state.sound !== null;
  if (hadSound) logCurrent();
  track = trackFor(id);
  if (old) {
    old.stop(FADE.sleep.switch, () => old.destroy(), "out");
    track.play(FADE.sleep.switch, "in"); // equal-power crossfade
  } else track.play(FADE.sleep.start);
  playedMs = 0;
  resumedAt = performance.now();
  pausedLeftMs = null;
  media(info.name);
  rememberSleepSoundStart(id, state.timer); // saved when the sound starts (K20)
  set({ sound: id, playing: true, finished: null });
  armTimer(state.timer > 0 ? state.timer * 60_000 : null);
}

export function togglePlay() {
  if (!track || !state.sound) return;
  if (state.playing) {
    playedMs += performance.now() - resumedAt;
    pausedLeftMs = endsAt === null ? null : Math.max(0, endsAt - Date.now());
    track.pause(FADE.sleep.pause);
    set({ playing: false });
  } else {
    resumedAt = performance.now();
    track.play(FADE.sleep.resume);
    set({ playing: true });
    // The countdown stops while paused and picks up where it was.
    if (pausedLeftMs !== null) armTimer(pausedLeftMs);
  }
}

/** Change the sleep timer. While a sound plays, the new length counts from now. */
export function setSleepTimer(minutes: number) {
  set({ timer: minutes });
  if (track && state.playing) {
    track.fadeIn(0.5);
    armTimer(minutes > 0 ? minutes * 60_000 : null);
  } else if (track) pausedLeftMs = minutes > 0 ? minutes * 60_000 : null;
}

/** Set the timer shown before anything plays (the remembered one). */
export function initSleepTimer(minutes: number) {
  if (!state.sound && state.timer !== minutes) set({ timer: minutes });
}

export function clearFinished() {
  set({ finished: null });
}

// Log what was heard if the page goes away while a sound is playing.
if (typeof window !== "undefined") {
  window.addEventListener("pagehide", () => {
    if (state.sound) logCurrent();
  });
}
