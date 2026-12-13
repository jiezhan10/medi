import { dayKey, type SessionRecord } from "./store";

export interface ChallengeDef {
  slug: string;
  days: number;
  kind: "any" | "breathe" | "meditate" | "sleep";
  minMinutes: number;
  /** English text; other languages are looked up from it. */
  title: string;
  text: string;
}

// Mirrors the rows in public.nasma_challenges. The text lives here so it can be translated.
export const CHALLENGES: ChallengeDef[] = [
  { slug: "first-week", days: 7, kind: "any", minMinutes: 3, title: "The first week", text: "Seven days of at least 3 minutes a day. Breathing, meditation or sleep, whatever suits you." },
  { slug: "calm-10", days: 10, kind: "breathe", minMinutes: 3, title: "Ten days of breathing", text: "Three minutes of breathing a day for 10 days. The easiest way to feel a difference." },
  { slug: "sleep-14", days: 14, kind: "sleep", minMinutes: 5, title: "14 nights of good sleep", text: "A sound or sleep meditation before every night, two weeks in a row." },
  { slug: "habit-21", days: 21, kind: "any", minMinutes: 5, title: "21 days to a habit", text: "Five minutes a day for 21 days, and meditation becomes a habit." },
  { slug: "mind-30", days: 30, kind: "meditate", minMinutes: 5, title: "30 days of meditation", text: "Meditation of five minutes or more every day, a whole month." },
];

/** Number of days since joining (inclusive of the join day) on which the person met the daily goal, capped at the challenge length. */
export function challengeProgress(sessions: SessionRecord[], c: ChallengeDef, joinedAt: string) {
  const from = new Date(joinedAt);
  from.setHours(0, 0, 0, 0);
  const perDay = new Map<string, number>();
  for (const s of sessions) {
    if (c.kind !== "any" && s.kind !== c.kind) continue;
    if (new Date(s.endedAt) < from) continue;
    const k = dayKey(new Date(s.endedAt));
    perDay.set(k, (perDay.get(k) ?? 0) + s.seconds / 60);
  }
  let done = 0;
  for (const m of perDay.values()) if (m >= c.minMinutes) done++;
  return Math.min(done, c.days);
}
