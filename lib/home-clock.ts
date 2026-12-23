// Home (Today): the SUGGESTION clock. Design system K4.2.
//
// Home has two clocks and neither is derived from the other:
//   the look       (honey, sage, night; colours, six flowers, sun or moon, title, cards)
//                  changes at 06:00, 11:00, 17:00. It is `sceneOfHour` in ./scenes.ts.
//   the suggestion (eyebrow, length, greeting, "For later tonight")
//                  changes at 05:00, 11:00, 17:00, 21:00. It is `suggestionOfHour` here.
// So 05:00 to 05:59 has the Night look but already says "good morning" and suggests Priming and manifesting.
//
// This file has no imports, so the tests in scripts/test-home-clock.mts can load it directly.

export type SuggestionTopic = "manifest" | "calm" | "body" | "sleep";

export interface Suggestion {
  /** Programme id (route /meditate/<topic>/). */
  topic: SuggestionTopic;
  /** English name, also the key of the Chinese string. */
  name: string;
  minutes: number;
  greeting: "good morning" | "good afternoon" | "good evening";
  /** "For later tonight" instead of "For later today". */
  tonight: boolean;
}

/** Suggestion changes at 05:00, 11:00, 17:00 and 21:00 (local hour, 0 to 23). */
export function suggestionOfHour(hour: number): Suggestion {
  if (hour >= 5 && hour < 11) return { topic: "manifest", name: "Priming and manifesting", minutes: 10, greeting: "good morning", tonight: false };
  if (hour >= 11 && hour < 17) return { topic: "calm", name: "Calm and stress release", minutes: 5, greeting: "good afternoon", tonight: false };
  if (hour >= 17 && hour < 21) return { topic: "body", name: "Body scan", minutes: 15, greeting: "good evening", tonight: true };
  return { topic: "sleep", name: "Falling asleep", minutes: 15, greeting: "good evening", tonight: true };
}
