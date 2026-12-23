// Home (Today) scene data: the meadow, sun, moon, stars and the three cards for each look.
// Design system section 12 (meadow) and K4.1 (cards). The look itself comes from `sceneOfHour` (./scenes.ts).
// The meadow is decoration, fixed per look; it is not the four flowers of the picker.

import type { SceneId } from "./scenes";

export type Symbol9 = "poppy" | "corn" | "anem" | "holly" | "sweet" | "scab" | "lily" | "iris" | "lav";

/** Colour variables of one flower: petal, second petal (iris), centre, stem (tall flowers). */
export interface Paint { p: string; p2?: string; c?: string; s?: string }

export interface MeadowSlot {
  /** px on the 390 x 844 phone */
  left: number; top: number; w: number; h: number;
  /** degrees */
  rot: number; mirror: boolean; sway: number;
  /** seconds */
  lean: number; delay: number;
}

/** Six slots, the same for every look (section 12). Base line y = 414, hidden by the hill that starts at 388. */
export const SLOTS: MeadowSlot[] = [
  { left: 13, top: 298, w: 72, h: 116, rot: -9, mirror: false, sway: 5.5, lean: 2.4, delay: 0 },
  { left: 75, top: 206, w: 63, h: 208, rot: -2, mirror: true, sway: 3.2, lean: 2.9, delay: -0.4 },
  { left: 138, top: 278, w: 72, h: 116, rot: 3, mirror: false, sway: 5, lean: 2.5, delay: -0.8 },
  { left: 201, top: 246, w: 99, h: 160, rot: -3, mirror: true, sway: 4, lean: 3.0, delay: -1.2 },
  { left: 262, top: 296, w: 68, h: 110, rot: 5, mirror: false, sway: 5.5, lean: 2.4, delay: -1.6 },
  { left: 308, top: 292, w: 73, h: 118, rot: -4, mirror: true, sway: 5, lean: 2.7, delay: -2.0 },
];
/** The tall second flower: the lavender is wider than the hollyhock (78 wide, left 67.5). */
export const LAVENDER_SLOT = { left: 67.5, w: 78 };

export interface MeadowFlower { symbol: Symbol9; name: string; paint: Paint }

export interface Look {
  stem: string;
  flowers: MeadowFlower[];
  /** The three square cards for later today (K4.1). Lengths other than Body scan are placeholders. */
  cards: { name: string; minutes: number; href: string; symbol: Symbol9; paint: Paint }[];
}

const IRIS_DAY: Paint = { p: "#6B5BA8", p2: "#8A7AC8", c: "#EBD27A" };

export const LOOKS: Record<SceneId, Look> = {
  honey: {
    stem: "#3F6B3A",
    flowers: [
      { symbol: "sweet", name: "Sweet pea", paint: { p: "#D4561A", c: "#8A2E0E" } },
      { symbol: "holly", name: "Hollyhock", paint: { p: "#C8431B", c: "#F3D67A" } },
      { symbol: "scab", name: "Scabious", paint: { p: "#E39A12", c: "#A8350F" } },
      { symbol: "sweet", name: "Sweet pea", paint: { p: "#D4561A", c: "#8A2E0E" } },
      { symbol: "lily", name: "Lily", paint: { p: "#E07B12", c: "#8A2E0E" } },
      { symbol: "sweet", name: "Sweet pea", paint: { p: "#8E3B6B", c: "#F3C44A" } },
    ],
    cards: [
      { name: "Calm", minutes: 10, href: "/meditate/calm/", symbol: "scab", paint: { p: "#F7D774", c: "#E56F2C" } },
      { name: "Breathe", minutes: 5, href: "/breathe/", symbol: "sweet", paint: { p: "#EE9A1A", c: "#D4561A" } },
      { name: "Sleep", minutes: 20, href: "/sleep/", symbol: "iris", paint: IRIS_DAY },
    ],
  },
  sage: {
    stem: "#2F5B35",
    flowers: [
      { symbol: "poppy", name: "Poppy", paint: { p: "#D4561A", c: "#33202E" } },
      { symbol: "holly", name: "Hollyhock", paint: { p: "#7E2F5A", c: "#F3D67A" } },
      { symbol: "corn", name: "Cornflower", paint: { p: "#3F5FB0", c: "#2B3224" } },
      { symbol: "poppy", name: "Poppy", paint: { p: "#C8431B", c: "#33202E" } },
      { symbol: "anem", name: "Anemone", paint: { p: "#8A5AA6", c: "#F3E7A8" } },
      { symbol: "poppy", name: "Poppy", paint: { p: "#E0A21B", c: "#8A2E0E" } },
    ],
    cards: [
      { name: "Focus", minutes: 10, href: "/meditate/focus/", symbol: "poppy", paint: { p: "#D4561A", c: "#33202E" } },
      { name: "Calm", minutes: 10, href: "/meditate/calm/", symbol: "scab", paint: { p: "#3F5FB0", c: "#F3E7A8" } },
      { name: "Sleep", minutes: 20, href: "/sleep/", symbol: "iris", paint: IRIS_DAY },
    ],
  },
  night: {
    stem: "#5E9470",
    flowers: [
      { symbol: "iris", name: "Iris", paint: { p: "#8A7AC8", p2: "#A99BE0", c: "#EBD27A" } },
      { symbol: "lav", name: "Lavender", paint: { p: "#B9A3E6", s: "#6FA07F" } },
      { symbol: "scab", name: "Scabious", paint: { p: "#A9B1E3", c: "#F5F2EA" } },
      { symbol: "iris", name: "Iris", paint: { p: "#9A8BE0", p2: "#B7A9F0", c: "#F3D67A" } },
      { symbol: "lily", name: "Moon lily", paint: { p: "#F5F2EA", c: "#EBD27A" } },
      { symbol: "scab", name: "Scabious", paint: { p: "#D9A7E0", c: "#F5F2EA" } },
    ],
    cards: [
      { name: "Body scan", minutes: 15, href: "/meditate/body/", symbol: "lily", paint: { p: "#F5F2EA", c: "#EBD27A" } },
      { name: "Breathe", minutes: 5, href: "/breathe/", symbol: "sweet", paint: { p: "#E8856A", c: "#F3C44A" } },
      { name: "Sleep", minutes: 20, href: "/sleep/", symbol: "iris", paint: { p: "#9A8BE0", p2: "#B7A9F0", c: "#F3D67A" } },
    ],
  },
};

/** Sun for honey and sage: halo (opacity .4) and disc, same colour. left, top, size in px. */
export const SUNS: Partial<Record<SceneId, { color: string; halo: [number, number, number]; disc: [number, number, number] }>> = {
  honey: { color: "#FCEFC4", halo: [138, 220, 273], disc: [192, 275, 164] },
  sage: { color: "#E9EFD9", halo: [173, 171, 166], disc: [206, 204, 100] },
};

/** Night stars: centre x, centre y, diameter, opacity. Static. */
export const STARS: [number, number, number, number][] = [
  [40, 215, 4.4, 0.8], [100, 168, 3.2, 0.55], [178, 194, 3.6, 0.65], [214, 150, 4.4, 0.8],
  [248, 226, 2.8, 0.5], [364, 120, 4.4, 0.75], [372, 252, 3.0, 0.5], [26, 280, 2.8, 0.45],
];
