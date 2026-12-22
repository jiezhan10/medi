import type { SoundscapeId } from "./audio";
import type { MusicId } from "./guided";

// The Sleep sounds list (K17): four Nature sounds and four Music pieces.

export type SleepSoundId = SoundscapeId | MusicId;

export interface SleepSound {
  id: SleepSoundId;
  group: "nature" | "music";
  /** English text, also the translation key. */
  name: string;
  line: string;
}

export const SLEEP_SOUNDS: SleepSound[] = [
  { id: "rain", group: "nature", name: "Rain", line: "Soft rain on the roof" },
  { id: "ocean", group: "nature", name: "Sea", line: "Waves coming and going" },
  { id: "wind", group: "nature", name: "Wind", line: "Wind in the trees" },
  { id: "brown", group: "nature", name: "Brown noise", line: "A deep, even noise" },
  { id: "tibetan", group: "music", name: "Tibetan bowls", line: "Singing bowls and a distant gong" },
  { id: "mantra", group: "music", name: "Mantra", line: "Om in deep voices" },
  { id: "flow", group: "music", name: "Soft piano", line: "Slow chords and space" },
  { id: "garden", group: "music", name: "Garden", line: "Gentle kalimba and marimba" },
];

export const SLEEP_TIMERS = [
  { value: 15, label: "15 min" },
  { value: 30, label: "30 min" },
  { value: 60, label: "1 hour" },
  { value: 0, label: "No limit" },
] as const;

export const DEFAULT_SLEEP_TIMER = 30;

export function sleepSound(id: string) {
  return SLEEP_SOUNDS.find((s) => s.id === id);
}
