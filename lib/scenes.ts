// Scene bundles (design system, scene swap of 22 Dec 2026).
//
// Three looks: honey (yellow), sage (green) and night. The clock decides which one is shown, through ONE
// function, `sceneOfHour`. Everything that changes with the look lives in the bundle below:
// the CSS theme name, the theme colour of the browser bar, the hero flower, the flower family, the splash meadow,
// the app icon and the hero line on Home. No other file chooses a colour or a flower family by hour name.
//
// Words stay with the hour (greetings, "Morning breath", "Midday reset", Meditate suggestions), so the
// hour names `Part` still exist for text. A scene is only the look.
//
// To change the pairing of hours and looks, change `HOUR_STARTS` and the `scene` of each part here.

import type { FlowerId, Part } from "./flowers";

export type SceneId = "honey" | "sage" | "night";

export interface Scene {
  id: SceneId;
  /** The value of <html data-theme>. The tokens for it are in app/globals.css. */
  theme: SceneId;
  /** Browser bar colour, equal to the ground token. */
  themeColor: string;
  /** The default flower: Home, splash, app icon, session flower. */
  hero: FlowerId;
  /** The four flowers offered at the end of a session, default first. */
  family: [FlowerId, FlowerId, FlowerId, FlowerId];
  /** Splash meadow, tall to short (K11). */
  meadow: [FlowerId, FlowerId, FlowerId, FlowerId, FlowerId];
  /** Hero line on the Home card. */
  heroLine: string;
  /** App icon (concept A): the hero head on the ground. */
  icon: { ground: string; symbol: string; vars: string };
}

export const SCENES: Record<SceneId, Scene> = {
  honey: {
    id: "honey", theme: "honey", themeColor: "#f9d88a",
    hero: "sweetpea",
    family: ["sweetpea", "scabious-n", "hollyhock-n", "lily"],
    meadow: ["scabious-n", "sweetpea", "hollyhock-n", "lily", "sweetpea"],
    heroLine: "Grow like a sweet pea",
    icon: { ground: "#F9D88A", symbol: "sweet", vars: "--p:#EE9A1A;--c:#D4561A" },
  },
  sage: {
    id: "sage", theme: "sage", themeColor: "#bcceae",
    hero: "poppy",
    family: ["poppy", "cornflower", "anemone", "hollyhock-m"],
    meadow: ["cornflower", "poppy", "anemone", "hollyhock-m", "poppy"],
    heroLine: "Open like a poppy",
    icon: { ground: "#BCCEAE", symbol: "poppy", vars: "--p:#C03C10;--c:#E6C85C" },
  },
  night: {
    id: "night", theme: "night", themeColor: "#26293a",
    hero: "iris",
    family: ["iris", "lavender", "moonlily", "scabious-e"],
    meadow: ["lavender", "iris", "moonlily", "scabious-e", "iris"],
    heroLine: "Close like an iris",
    icon: { ground: "#26293A", symbol: "iris", vars: "--p:#6B5BA8;--p2:#8A7AC8;--c:#EBD27A" },
  },
};

/** Which look each hour name wears. */
export const SCENE_OF_PART: Record<Part, SceneId> = { morning: "honey", noon: "sage", night: "night" };

/** First hour of each part. Night runs from 17:00 to 06:00. */
export const HOUR_STARTS = { morning: 6, noon: 11, night: 17 } as const;

/** Morning 6:00 to 11:00, noon 11:00 to 17:00, night 17:00 to 6:00. */
export function partOfHour(hour: number): Part {
  if (hour >= HOUR_STARTS.morning && hour < HOUR_STARTS.noon) return "morning";
  if (hour >= HOUR_STARTS.noon && hour < HOUR_STARTS.night) return "noon";
  return "night";
}

/** The one function from the clock to a scene bundle. */
export function sceneOfHour(hour: number): Scene {
  return SCENES[SCENE_OF_PART[partOfHour(hour)]];
}

export function sceneOfPart(part: Part): Scene {
  return SCENES[SCENE_OF_PART[part]];
}

/**
 * The same mapping as a small script for <head>, so the right look is on the page before first paint.
 * It is built from the data above, so it cannot drift from `sceneOfHour`.
 */
export function themeScript(): string {
  const data = {
    starts: HOUR_STARTS,
    scene: SCENE_OF_PART,
    color: Object.fromEntries(Object.values(SCENES).map((s) => [s.id, s.themeColor])),
  };
  return `(function(){try{var D=${JSON.stringify(data)};var h=new Date().getHours();var p=h>=D.starts.morning&&h<D.starts.noon?"morning":h>=D.starts.noon&&h<D.starts.night?"noon":"night";var s=D.scene[p];document.documentElement.setAttribute("data-theme",s);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",D.color[s]);}catch(e){}})();`;
}
