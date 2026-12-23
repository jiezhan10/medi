import { SCENES, SCENE_OF_PART, sceneOfPart } from "./scenes";

// The twelve flowers of Fieldnote: four for each time of day. The first of each hour is its default.
// Colour tells you the time of day, so the hour a session ends decides which four are offered.

export type Part = "morning" | "noon" | "night";

export type FlowerId =
  | "poppy" | "cornflower" | "anemone" | "hollyhock-m"
  | "sweetpea" | "scabious-n" | "hollyhock-n" | "lily"
  | "iris" | "lavender" | "moonlily" | "scabious-e";

export interface FlowerDef {
  id: FlowerId;
  /** English name, also the translation key. */
  name: string;
  part: Part;
}

export const FLOWERS: FlowerDef[] = [
  // Morning (honey scene): Sweet pea family.
  { id: "sweetpea", name: "Sweet pea", part: "morning" },
  { id: "scabious-n", name: "Scabious", part: "morning" },
  { id: "hollyhock-n", name: "Hollyhock", part: "morning" },
  { id: "lily", name: "Lily", part: "morning" },
  // Noon (sage scene): Poppy family.
  { id: "poppy", name: "Poppy", part: "noon" },
  { id: "cornflower", name: "Cornflower", part: "noon" },
  { id: "anemone", name: "Anemone", part: "noon" },
  { id: "hollyhock-m", name: "Hollyhock", part: "noon" },
  { id: "iris", name: "Iris", part: "night" },
  { id: "lavender", name: "Lavender", part: "night" },
  { id: "moonlily", name: "Moon lily", part: "night" },
  { id: "scabious-e", name: "Scabious", part: "night" },
];

export const PART_LABEL: Record<Part, string> = { morning: "Morning", noon: "Noon", night: "Night" };

export { partOfHour } from "./scenes";

export function flowersFor(part: Part): FlowerDef[] {
  return sceneOfPart(part).family.map(flowerById);
}

export function flowerById(id: string): FlowerDef {
  return FLOWERS.find((f) => f.id === id) ?? FLOWERS[0];
}

export function randomFlower(part: Part): FlowerDef {
  const four = flowersFor(part);
  return four[Math.floor(Math.random() * four.length)];
}

// ---------- moods ----------
// Five moods from the check-in. They are stored as the existing 1 to 5 mood value, in this order.

export interface MoodDef {
  value: 1 | 2 | 3 | 4 | 5;
  name: string;
  note: string;
  color: string;
}

export const MOODS: MoodDef[] = [
  { value: 1, name: "Resting", note: "Closed up, and that is fine", color: "#b8a48a" },
  { value: 2, name: "Tender", note: "A little raw, a little soft", color: "#5b6fb8" },
  { value: 3, name: "Steady", note: "Even and open", color: "#6e5baa" },
  { value: 4, name: "Bright", note: "Light and awake", color: "#e98fae" },
  { value: 5, name: "Overflowing", note: "Full of colour", color: "#c23b0e" },
];

export function moodDef(value: number): MoodDef {
  return MOODS[Math.min(5, Math.max(1, value)) - 1];
}

// ---------- art ----------
// How each flower is drawn: which symbol, its colours (CSS variables on the <use>) and its stem colour.
// Shapes are 100 x 100 heads, except lavender (60 x 160) and hollyhock (60 x 200), which carry their own stem.

export interface FlowerArt {
  symbol: "poppy" | "corn" | "anem" | "holly" | "sweet" | "scab" | "lily" | "iris" | "lav";
  vars: Record<string, string>;
  stem: string;
}

export const ART: Record<FlowerId, FlowerArt> = {
  poppy: { symbol: "poppy", vars: { "--p": "#C03C10", "--c": "#E6C85C" }, stem: "#5E6F4F" },
  cornflower: { symbol: "corn", vars: { "--p": "#5C74B8", "--c": "#E6C85C" }, stem: "#5E6F4F" },
  anemone: { symbol: "anem", vars: { "--p": "#FFFFFF", "--c": "#2B3224" }, stem: "#5E6F4F" },
  "hollyhock-m": { symbol: "holly", vars: { "--p": "#F3C9A0", "--c": "#E6C85C", "--s": "#5E6F4F" }, stem: "#5E6F4F" },
  sweetpea: { symbol: "sweet", vars: { "--p": "#EE9A1A", "--c": "#D4561A" }, stem: "#5E8C5A" },
  "scabious-n": { symbol: "scab", vars: { "--p": "#F7D774", "--c": "#E56F2C" }, stem: "#5E8C5A" },
  "hollyhock-n": { symbol: "holly", vars: { "--p": "#F29A2E", "--c": "#FBE08A", "--s": "#5E8C5A" }, stem: "#5E8C5A" },
  lily: { symbol: "lily", vars: { "--p": "#F8C25A", "--c": "#E56F2C" }, stem: "#5E8C5A" },
  iris: { symbol: "iris", vars: { "--p": "#6B5BA8", "--p2": "#8A7AC8", "--c": "#EBD27A" }, stem: "#7C9A78" },
  lavender: { symbol: "lav", vars: { "--p": "#8A7AC8", "--s": "#7C9A78" }, stem: "#7C9A78" },
  moonlily: { symbol: "lily", vars: { "--p": "#E8E4FA", "--c": "#EBD27A" }, stem: "#7C9A78" },
  "scabious-e": { symbol: "scab", vars: { "--p": "#A9B1E3", "--c": "#EBD27A" }, stem: "#7C9A78" },
};

/** The default (first) flower of each hour: sweet pea (morning), poppy (noon), iris (night). Comes from the scene bundles. */
export const HERO: Record<Part, FlowerId> = {
  morning: SCENES[SCENE_OF_PART.morning].hero,
  noon: SCENES[SCENE_OF_PART.noon].hero,
  night: SCENES[SCENE_OF_PART.night].hero,
};
