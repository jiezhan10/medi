import type { Part } from "./flowers";
import type { HeadId } from "./heads";
import type { Minutes, TopicId, Voice } from "./guided";

// The Meditate programs (design system K15, K18) and the Falling asleep door (K16). The screens read everything
// from this config, so a program's text, lengths and voices can be added or changed here and nowhere else.
// Only Body scan has its final content. For the others the lengths and voices below match the audio files that exist today.

export type ProgramId = "pregnancy" | "manifest" | "body" | "focus" | "calm" | "sleep" | "silent";

export interface ProgramDef {
  id: ProgramId;
  /** Guided audio set (audio/guided/<topic>-<min>-<voice>.mp3). None for the silent timer. */
  topic?: TopicId;
  /** English text, also the translation key. */
  name: string;
  /** One line under the name in lists. */
  line: string;
  /** The longer line on the program screen. */
  intro: string;
  eyebrow: "Meditate" | "Sleep";
  lengths: number[];
  voices: Voice[];
  /** Whether the program has a Voice and music row. */
  voiceAndMusic: boolean;
  /** Flower head per hour (K15 table). */
  head: Record<Part, HeadId>;
  /** In the five-row list of the Meditate screen. */
  inList: boolean;
  /** True when the text, lengths and voices are final (only Body scan today). */
  final: boolean;
}

const LENGTHS = [5, 10, 15, 20];

export const PROGRAMS: ProgramDef[] = [
  {
    id: "pregnancy", topic: "pregnancy", name: "Turning gently", line: "Gentle attention for late pregnancy",
    intro: "Gentle attention for late pregnancy", eyebrow: "Meditate", lengths: LENGTHS, voices: ["f", "m"], voiceAndMusic: true,
    head: { morning: "sweetpea", noon: "poppy", night: "iris" }, inList: true, final: false,
  },
  {
    id: "manifest", topic: "manifest", name: "Priming and manifesting", line: "Picture what you want, feel it now",
    intro: "Picture what you want, feel it now", eyebrow: "Meditate", lengths: LENGTHS, voices: ["f", "m"], voiceAndMusic: true,
    head: { morning: "scabious", noon: "cornflower", night: "moonlily" }, inList: true, final: false,
  },
  {
    id: "body", topic: "body", name: "Body scan", line: "Rest your attention from feet to head",
    intro: "A slow journey of attention from the feet to the head.", eyebrow: "Meditate", lengths: LENGTHS, voices: ["f", "m"], voiceAndMusic: true,
    head: { morning: "lily", noon: "anemone", night: "scabious" }, inList: true, final: true,
  },
  {
    id: "focus", topic: "focus", name: "Focus and morning start", line: "Begin the day clear and present",
    intro: "Begin the day clear and present", eyebrow: "Meditate", lengths: LENGTHS, voices: ["f", "m"], voiceAndMusic: true,
    head: { morning: "poppy", noon: "scabious", night: "anemone" }, inList: true, final: false,
  },
  {
    id: "silent", name: "Silent timer", line: "Sit in silence, at your own length",
    intro: "Sit in silence, at your own length", eyebrow: "Meditate", lengths: LENGTHS, voices: [], voiceAndMusic: false,
    head: { morning: "iris", noon: "lily", night: "cornflower" }, inList: true, final: false,
  },
  // Not in the five rows: the noon suggestion on the Meditate screen (K15), and still reachable from Recently used.
  {
    id: "calm", topic: "calm", name: "Calm and stress release", line: "Let go of tension, bit by bit",
    intro: "Let go of tension, bit by bit", eyebrow: "Meditate", lengths: LENGTHS, voices: ["f", "m"], voiceAndMusic: true,
    head: { morning: "scabious", noon: "cornflower", night: "moonlily" }, inList: false, final: false,
  },
  // The Sleep door "Falling asleep" (K16). Not drawn yet: K18 layout, eyebrow "Sleep", lengths 5, 10, 15, 20.
  {
    id: "sleep", topic: "sleep", name: "Falling asleep", line: "Let the day go and sink slowly into deep sleep.",
    intro: "Let the day go and sink slowly into deep sleep.", eyebrow: "Sleep", lengths: LENGTHS, voices: ["f", "m"], voiceAndMusic: true,
    head: { morning: "lily", noon: "anemone", night: "moonlily" }, inList: false, final: false,
  },
];

export function program(id: string): ProgramDef | undefined {
  return PROGRAMS.find((p) => p.id === id);
}

export const LIST_PROGRAMS = PROGRAMS.filter((p) => p.inList);

/** The program suggested on the Meditate screen for each hour (K15). */
export const SUGGESTED: Record<Part, ProgramId> = { morning: "focus", noon: "calm", night: "body" };

export const DEFAULT_MINUTES: Minutes = 10;

/** The Practice cards (K13): flower per hour for Breathe, Meditate, Sleep. */
export const CARD_FLOWER = {
  breathe: { morning: "sweetpea", noon: "poppy", night: "iris" },
  meditate: { morning: "scabious-n", noon: "cornflower", night: "lavender" },
  sleep: { morning: "hollyhock-n", noon: "anemone", night: "moonlily" },
} as const;
