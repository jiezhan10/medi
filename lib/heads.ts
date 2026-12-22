import type { Part } from "./flowers";

// Flower head icons (design system K22): only the head, no stem, no leaves, no round background.
// Which flower head is drawn in which colours depends on the hour. Symbols come from FlowerDefs.

export type HeadId = "poppy" | "cornflower" | "anemone" | "scabious" | "lily" | "sweetpea" | "iris" | "moonlily";

export const HEAD_SYMBOL: Record<HeadId, string> = {
  poppy: "poppy",
  cornflower: "corn",
  anemone: "anem",
  scabious: "scab",
  lily: "lily",
  moonlily: "lily",
  sweetpea: "sweet",
  iris: "iris",
};

type Vars = Record<string, string>;

/** K22 colour table. --p petal, --p2 second petal tone, --c centre. */
export const HEAD_COLORS: Record<Part, Partial<Record<HeadId, Vars>>> = {
  morning: {
    poppy: { "--p": "#C03C10", "--c": "#E6C85C" },
    cornflower: { "--p": "#5C74B8", "--c": "#E6C85C" },
    anemone: { "--p": "#FFFFFF", "--c": "#2B3224" },
    scabious: { "--p": "#8FA9E0", "--c": "#E6C85C" },
    lily: { "--p": "#E8A58A", "--c": "#C03C10" },
  },
  noon: {
    sweetpea: { "--p": "#EE9A1A", "--c": "#D4561A" },
    scabious: { "--p": "#F7D774", "--c": "#E56F2C" },
    lily: { "--p": "#F8C25A", "--c": "#E56F2C" },
    poppy: { "--p": "#F29A2E", "--c": "#D4561A" },
    iris: { "--p": "#C9742A", "--p2": "#E0A040", "--c": "#EBD27A" },
  },
  night: {
    iris: { "--p": "#6B5BA8", "--p2": "#8A7AC8", "--c": "#EBD27A" },
    moonlily: { "--p": "#E8E4FA", "--c": "#EBD27A" },
    scabious: { "--p": "#A9B1E3", "--c": "#EBD27A" },
    anemone: { "--p": "#F5F2EA", "--c": "#EBD27A" },
    cornflower: { "--p": "#8A7AC8", "--c": "#EBD27A" },
  },
};

/** The five heads of each hour, in the order of the K22 table. Used to give list rows a head. */
export const HEADS_OF: Record<Part, HeadId[]> = {
  morning: ["poppy", "cornflower", "anemone", "scabious", "lily"],
  noon: ["sweetpea", "scabious", "lily", "poppy", "iris"],
  night: ["iris", "moonlily", "scabious", "anemone", "cornflower"],
};

/** The hour's own default flower head (poppy, sweet pea, iris). */
export const HERO_HEAD: Record<Part, HeadId> = { morning: "poppy", noon: "sweetpea", night: "iris" };

/** A head that has no colours at this hour falls back to the hour's default head, so something is always drawn. */
export function headVars(part: Part, id: HeadId): { id: HeadId; vars: Vars } {
  const vars = HEAD_COLORS[part][id];
  if (vars) return { id, vars };
  const fb = HERO_HEAD[part];
  return { id: fb, vars: HEAD_COLORS[part][fb]! };
}
