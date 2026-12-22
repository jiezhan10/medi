"use client";

import { MUSIC, VOICES, type MusicId, type Voice } from "./guided";
import { BREATH_PATTERNS } from "./content";
import { DEFAULT_MINUTES, program, type ProgramDef } from "./programs";
import { DEFAULT_SLEEP_TIMER, SLEEP_TIMERS, sleepSound } from "./sleep-sounds";
import { pushRecent, updateChoices, updateSettings, useStore, type Choices, type RecentItem, type Settings } from "./store";

// First-time defaults and the rules for remembered choices (design system K20).
// The defaults are marked "to confirm" in the design: change them here and nowhere else.
export const DEFAULTS = {
  minutes: DEFAULT_MINUTES, // 10 min
  voice: "f" as Voice, // Female voice
  music: "tibetan" as MusicId, // Tibetan bowls
  breatheExercise: "slow",
  breatheMinutes: 3,
  sleepTimer: DEFAULT_SLEEP_TIMER, // 30 min
};

export const BREATHE_LENGTHS = [1, 3, 5, 10];

export type MusicChoice = MusicId | "none";

/** What will really play. A stored voice or music that no longer exists falls back to the default (K20). */
export function resolveMusic(c: Choices | undefined): MusicChoice {
  const m = c?.music;
  if (m === "none") return "none";
  if (m && MUSIC.some((x) => x.id === m)) return m as MusicId;
  return DEFAULTS.music;
}

export function resolveVoice(settings: Settings, p?: ProgramDef): Voice {
  const v = settings.voice;
  const ok = VOICES.some((x) => x.id === v) ? v : DEFAULTS.voice;
  if (p && p.voices.length && !p.voices.includes(ok)) return p.voices[0];
  return ok;
}

export function resolveMinutes(c: Choices | undefined, p: ProgramDef): number {
  const m = c?.lengths?.[p.id];
  return m && p.lengths.includes(m) ? m : p.lengths.includes(DEFAULTS.minutes) ? DEFAULTS.minutes : p.lengths[0];
}

export function resolveBreathe(c: Choices | undefined) {
  const b = c?.breathe;
  const exercise = b && BREATH_PATTERNS.some((p) => p.id === b.exercise) ? b.exercise : DEFAULTS.breatheExercise;
  const minutes = b && BREATHE_LENGTHS.includes(b.minutes) ? b.minutes : DEFAULTS.breatheMinutes;
  return { exercise, minutes };
}

export function resolveSleepTimer(c: Choices | undefined): number {
  const t = c?.sleepTimer;
  return t !== undefined && SLEEP_TIMERS.some((x) => x.value === t) ? t : DEFAULTS.sleepTimer;
}

/** Remember a guided program or silent timer when it starts: its length, plus the global voice and music. */
export function rememberProgramStart(p: ProgramDef, minutes: number, voice?: Voice, music?: MusicChoice) {
  updateChoices((c) =>
    pushRecent(
      { ...c, lengths: { ...c.lengths, [p.id]: minutes }, ...(music ? { music } : {}) },
      { kind: p.eyebrow === "Sleep" ? "sleep" : "meditate", id: p.id, minutes },
    ),
  );
  if (voice) updateSettings({ voice });
}

export function rememberBreatheStart(exercise: string, minutes: number) {
  updateChoices((c) => pushRecent({ ...c, breathe: { exercise, minutes } }, { kind: "breathe", id: exercise, minutes }));
}

export function rememberSleepSoundStart(soundId: string, timer: number) {
  updateChoices((c) => pushRecent({ ...c, sleepSound: soundId, sleepTimer: timer }, { kind: "sleep", id: soundId, minutes: timer || undefined }));
}

/** Remembered choices as hooks. */
export function useChoices() {
  const { settings } = useStore();
  return settings.choices ?? {};
}

/** Recent items whose target still exists. */
export function recentItems(c: Choices | undefined): RecentItem[] {
  return (c?.recent ?? [])
    .filter((r) => (r.kind === "breathe" ? BREATH_PATTERNS.some((p) => p.id === r.id) : program(r.id) ? true : r.kind === "sleep" && !!sleepSound(r.id)))
    .slice(0, 3);
}
