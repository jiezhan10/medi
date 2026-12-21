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
  description: string;
  phases: Phase[];
}

const IN = (s: number): Phase => ({ label: "Breathe in", seconds: s, scale: 1, cue: "in" });
const OUT = (s: number): Phase => ({ label: "Breathe out", seconds: s, scale: 0.55, cue: "out" });
const HOLD_FULL = (s: number): Phase => ({ label: "Hold", seconds: s, scale: 1, cue: "hold" });
const HOLD_EMPTY = (s: number): Phase => ({ label: "Hold", seconds: s, scale: 0.55, cue: "hold" });

export const BREATH_PATTERNS: BreathPattern[] = [
  {
    id: "slow",
    name: "Slow breath",
    description: "Six slow counts in, six slow counts out. The Fieldnote rhythm, one steady wave.",
    phases: [IN(6), OUT(6)],
  },
  {
    id: "calm",
    name: "Calming",
    description: "Inhale for 4, a long exhale for 6. A long exhale slows the heart rate.",
    phases: [IN(4), OUT(6)],
  },
  {
    id: "box",
    name: "Box breathing",
    description: "4 in, 4 hold, 4 out, 4 hold. For focus and before a stressful moment.",
    phases: [IN(4), HOLD_FULL(4), OUT(4), HOLD_EMPTY(4)],
  },
  {
    id: "478",
    name: "4-7-8",
    description: "4 in, 7 hold, 8 out. Good before sleep.",
    phases: [IN(4), HOLD_FULL(7), OUT(8)],
  },
  {
    id: "coherent",
    name: "Coherent",
    description: "Five and a half seconds in, five and a half out. An even, pleasant rhythm.",
    phases: [IN(5.5), OUT(5.5)],
  },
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
