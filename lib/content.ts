import type { SoundscapeId } from "./audio";

export interface Phase {
  label: string;
  seconds: number;
  /** Circle scale at the end of this phase (0.55 = empty lungs, 1 = full). */
  scale: number;
  cue: "in" | "out" | "hold";
}

export interface BreathPattern {
  id: string;
  name: string;
  /** "Breathe in for 6, out for 6." (K14) */
  pattern: string;
  /** "The Fieldnote rhythm, one steady wave." (K14) */
  purpose: string;
  phases: Phase[];
}

const IN = (s: number): Phase => ({ label: "Breathe in", seconds: s, scale: 1, cue: "in" });
const OUT = (s: number): Phase => ({ label: "Breathe out", seconds: s, scale: 0.55, cue: "out" });
const HOLD_FULL = (s: number): Phase => ({ label: "Hold", seconds: s, scale: 1, cue: "hold" });
const HOLD_EMPTY = (s: number): Phase => ({ label: "Hold", seconds: s, scale: 0.55, cue: "hold" });

// Phases per exercise: animation spec 8a.1. A hold keeps the flower still at the size of the phase before.
export const BREATH_PATTERNS: BreathPattern[] = [
  { id: "slow", name: "Slow breath", pattern: "Breathe in for 6, out for 6.", purpose: "The Fieldnote rhythm, one steady wave.", phases: [IN(6), OUT(6)] },
  { id: "calm", name: "Calming", pattern: "Breathe in for 4, out for 6.", purpose: "A longer breath out helps you settle.", phases: [IN(4), OUT(6)] },
  { id: "box", name: "Box", pattern: "In 4, hold 4, out 4, hold 4.", purpose: "For focus, and before a stressful moment.", phases: [IN(4), HOLD_FULL(4), OUT(4), HOLD_EMPTY(4)] },
  { id: "478", name: "4-7-8", pattern: "In 4, hold 7, out 8.", purpose: "Good before sleep.", phases: [IN(4), HOLD_FULL(7), OUT(8)] },
  { id: "coherent", name: "Coherent", pattern: "In 5½ seconds, out 5½ seconds.", purpose: "An even, pleasant rhythm.", phases: [IN(5.5), OUT(5.5)] },
];

export interface Soundscape {
  id: SoundscapeId;
  name: string;
  description: string;
  hue: number;
}

export const SOUNDSCAPES: Soundscape[] = [
  { id: "rain", name: "Rain", description: "Soft rain on the roof", hue: 210 },
  { id: "ocean", name: "Sea", description: "Waves coming and going", hue: 190 },
  { id: "wind", name: "Wind", description: "Wind in the trees", hue: 150 },
  { id: "brown", name: "Brown noise", description: "A deep, even noise that masks background sounds", hue: 30 },
];

export function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 22) return "Good evening";
  return "Good night";
}

export function formatClock(totalSeconds: number) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}
