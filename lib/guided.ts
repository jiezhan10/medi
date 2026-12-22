import script from "@/content/guided.json";
import timeline from "./guided-timeline.json";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${BASE}/${path.replace(/^\//, "")}`;

export type TopicId = "calm" | "body" | "sleep" | "focus" | "manifest" | "pregnancy";
export type Voice = "f" | "m";
export type Minutes = 5 | 10 | 15 | 20;

export const DURATIONS: Minutes[] = [5, 10, 15, 20];

export const VOICES: { id: Voice; label: string }[] = [
  { id: "f", label: "Female voice" },
  { id: "m", label: "Male voice" },
];

export interface Topic {
  id: TopicId;
  title: string;
  subtitle: string;
  image: string;
  tint: string;
  defaultMusic: MusicId;
  isNew: boolean;
  phrases: string[];
}

const META: Record<TopicId, { image: string; tint: string; music: MusicId; isNew?: boolean }> = {
  pregnancy: { image: "img/topic-pregnancy.webp", tint: "#f0bfc8", music: "flow", isNew: true },
  manifest: { image: "img/topic-manifest.webp", tint: "#f2c98f", music: "mantra", isNew: true },
  calm: { image: "img/topic-calm.webp", tint: "#e9b7a0", music: "flow" },
  body: { image: "img/topic-body.webp", tint: "#c6b9f2", music: "tibetan" },
  sleep: { image: "img/topic-sleep.webp", tint: "#8f9ad8", music: "tibetan" },
  focus: { image: "img/topic-focus.webp", tint: "#b4d4c8", music: "garden" },
};

// Display order: the newest collection first.
const ORDER: TopicId[] = ["pregnancy", "manifest", "calm", "body", "sleep", "focus"];

export const TOPICS: Topic[] = script.topics.map((t) => {
  const id = t.id as TopicId;
  return {
    id,
    title: t.title,
    subtitle: t.subtitle,
    image: META[id].image,
    tint: META[id].tint,
    defaultMusic: META[id].music,
    isNew: Boolean(META[id].isNew),
    phrases: t.phrases.map((p) => p.text),
  };
}).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

export function topic(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function sessionUrl(t: TopicId, minutes: Minutes, voice: Voice) {
  return asset(`audio/guided/${t}-${minutes}-${voice}.mp3`);
}

/** Phrase start times (seconds) for captions: [[start, phraseIndex], ...]. */
export function cues(t: TopicId, minutes: Minutes, voice: Voice): [number, number][] {
  return ((timeline as unknown as Record<string, [number, number][]>)[`${t}-${minutes}-${voice}`] ?? []) as [number, number][];
}

// ---------- background music (original pieces generated with Lyria) ----------

export type MusicId = "tibetan" | "mantra" | "flow" | "garden";

export const MUSIC: { id: MusicId; name: string; description: string; image: string }[] = [
  { id: "tibetan", name: "Tibetan bowls", description: "Singing bowls and a distant gong", image: "img/music-tibetan.webp" },
  { id: "mantra", name: "Mantra", description: "Om in deep voices", image: "img/music-mantra.webp" },
  { id: "flow", name: "Soft piano", description: "Slow chords and space", image: "img/card-breathe.webp" },
  { id: "garden", name: "Garden", description: "Gentle kalimba and marimba", image: "img/topic-focus.webp" },
];

export const musicUrl = (id: MusicId) => asset(`audio/music/${id}.mp3`);
