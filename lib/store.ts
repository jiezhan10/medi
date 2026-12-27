"use client";

import { useSyncExternalStore } from "react";

// Local first: everything is saved in this browser (localStorage). When signed in, lib/sync.ts mirrors it to Supabase.

export type SessionKind = "breathe" | "meditate" | "sleep";

export interface SessionRecord {
  id: string;
  kind: SessionKind;
  title: string;
  seconds: number;
  endedAt: string; // ISO
}

export interface MoodRecord {
  id: string;
  mood: 1 | 2 | 3 | 4 | 5;
  at: string; // ISO
}

/** One flower in the field. x and y are 0 to 1 inside the field; the flower stands with its base at that point. */
export interface Planting {
  id: string;
  flower: string; // FlowerId
  x: number;
  y: number;
  at: string; // ISO, the moment it was planted (the end of the session)
  kind: SessionKind;
  title: string; // stored in English, translated when shown
  seconds: number;
}

/** One entry of "Recently used" (K13): what was started, and with which length. */
export interface RecentItem {
  kind: SessionKind;
  /** Breathe exercise id, meditate program id, or sleep sound id. */
  id: string;
  minutes?: number;
  at: string; // ISO
}

/**
 * Remembered choices (K20). Saved when a session starts. They live inside Settings, so they are mirrored to the
 * account like the other settings (lib/sync.ts) and follow the user across devices; without an account they stay in this browser.
 * A missing value means "first time": the defaults in lib/choices.ts apply.
 */
export interface Choices {
  /** Background music for guided programs (global). */
  music?: string;
  /** Length in minutes, remembered per program id. */
  lengths?: Record<string, number>;
  breathe?: { exercise: string; minutes: number };
  /** Sleep timer in minutes, 0 = no limit. */
  sleepTimer?: number;
  sleepSound?: string;
  /** Silent timer: length, interval bell and background sound. */
  silent?: { minutes: number; interval: number; ambient: string };
  recent?: RecentItem[];
}

export interface Settings {
  sound: boolean;
  haptics: boolean;
  /** Guide voice (global). */
  voice: "f" | "m";
  /** Not used any more: the music choice is in `choices.music`. Kept so older saved data still loads. */
  music?: string;
  musicVolume: number;
  choices?: Choices;
}

export interface LastGuided {
  topic: string;
  minutes: number;
  at: string; // ISO
}

export interface State {
  sessions: SessionRecord[];
  moods: MoodRecord[];
  plantings: Planting[];
  settings: Settings;
  lastGuided?: LastGuided;
}

const KEY = "nasma:v1";
const LEGACY_KEY = "medi:v1";
const CHANGE_EVENT = "medi:store";
const EMPTY: State = { sessions: [], moods: [], plantings: [], settings: { sound: true, haptics: true, voice: "f", musicVolume: 0.5, choices: {} } };

let cache: State | null = null;

/** Set by lib/sync.ts. Called after every local write so signed-in users are mirrored to the cloud. */
export interface Syncer {
  session(r: SessionRecord): void;
  mood(r: MoodRecord): void;
  settings(s: Settings): void;
  planting(r: Planting): void;
  /** Delete the cloud copy too, otherwise the next sync would bring the history back. */
  clear(): void;
}
let syncer: Syncer | null = null;
export function setSyncer(s: Syncer | null) {
  syncer = s;
}

function read(): State {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY) ?? window.localStorage.getItem(LEGACY_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<State>) : {};
    cache = {
      sessions: parsed.sessions ?? [],
      moods: parsed.moods ?? [],
      plantings: parsed.plantings ?? [],
      settings: { ...EMPTY.settings, ...parsed.settings },
      lastGuided: parsed.lastGuided,
    };
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function write(next: State) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private mode or full storage: keep the in-memory copy for this visit.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      onChange();
    }
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStore(): State {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

function newId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function addSession(kind: SessionKind, title: string, seconds: number) {
  if (seconds < 30) return; // Too short to count.
  const s = read();
  const record: SessionRecord = { id: newId(), kind, title, seconds: Math.round(seconds), endedAt: new Date().toISOString() };
  write({ ...s, sessions: [record, ...s.sessions].slice(0, 1000) });
  syncer?.session(record);
}

export function addMood(mood: MoodRecord["mood"]) {
  const s = read();
  const record: MoodRecord = { id: newId(), mood, at: new Date().toISOString() };
  write({ ...s, moods: [record, ...s.moods].slice(0, 500) });
  syncer?.mood(record);
}

/** Plant one flower for a finished session. */
export function addPlanting(p: Omit<Planting, "id" | "at"> & { at?: string }): Planting {
  const s = read();
  const record: Planting = { ...p, id: newId(), at: p.at ?? new Date().toISOString() };
  write({ ...s, plantings: [record, ...s.plantings] });
  syncer?.planting(record);
  return record;
}

export function setLastGuided(topic: string, minutes: number) {
  const s = read();
  write({ ...s, lastGuided: { topic, minutes, at: new Date().toISOString() } });
}

/** Save remembered choices. Call it when a session starts, not when a sheet closes (K20). */
export function updateChoices(patch: (c: Choices) => Choices) {
  const s = read();
  const settings = { ...s.settings, choices: patch(s.settings.choices ?? {}) };
  write({ ...s, settings });
  syncer?.settings(settings);
}

/** Put a started session at the top of Recently used: the last 3 different sessions, newest first. */
export function pushRecent(c: Choices, item: Omit<RecentItem, "at">): Choices {
  const rest = (c.recent ?? []).filter((r) => !(r.kind === item.kind && r.id === item.id));
  return { ...c, recent: [{ ...item, at: new Date().toISOString() }, ...rest].slice(0, 3) };
}

export function updateSettings(patch: Partial<Settings>) {
  const s = read();
  const settings = { ...s.settings, ...patch };
  write({ ...s, settings });
  syncer?.settings(settings);
}

/** Merge records from the cloud into the local copy (union by id). Returns what the cloud is missing. */
export function mergeRemote(remote: {
  sessions: SessionRecord[];
  moods: MoodRecord[];
  /** null = the cloud could not be asked for flowers (e.g. the table is not set up yet): leave them alone. */
  plantings: Planting[] | null;
  settings?: Partial<Settings> | null;
}) {
  const s = read();
  const sIds = new Set(s.sessions.map((x) => x.id));
  const mIds = new Set(s.moods.map((x) => x.id));
  const pIds = new Set(s.plantings.map((x) => x.id));
  const sessions = [...s.sessions, ...remote.sessions.filter((x) => !sIds.has(x.id))].sort((a, b) => b.endedAt.localeCompare(a.endedAt)).slice(0, 1000);
  const moods = [...s.moods, ...remote.moods.filter((x) => !mIds.has(x.id))].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 500);
  const plantings = remote.plantings ? [...s.plantings, ...remote.plantings.filter((x) => !pIds.has(x.id))].sort((a, b) => b.at.localeCompare(a.at)) : s.plantings;
  const settings = remote.settings ? { ...s.settings, ...remote.settings } : s.settings;
  write({ ...s, sessions, moods, plantings, settings });
  const remoteSIds = new Set(remote.sessions.map((x) => x.id));
  const remoteMIds = new Set(remote.moods.map((x) => x.id));
  const remotePIds = new Set((remote.plantings ?? []).map((x) => x.id));
  return {
    sessions: sessions.filter((x) => !remoteSIds.has(x.id)),
    moods: moods.filter((x) => !remoteMIds.has(x.id)),
    plantings: remote.plantings ? plantings.filter((x) => !remotePIds.has(x.id)) : [],
    settings,
  };
}

/** Wipe local history (used when a different person signs in on this device). */
export function resetLocal() {
  write({ ...EMPTY, settings: EMPTY.settings });
}

export function clearAll() {
  write({ ...EMPTY, settings: read().settings });
  syncer?.clear();
}

// ---------- derived stats ----------

export function dayKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function minutesByDay(sessions: SessionRecord[]) {
  const map = new Map<string, number>();
  for (const s of sessions) {
    const k = dayKey(new Date(s.endedAt));
    map.set(k, (map.get(k) ?? 0) + s.seconds / 60);
  }
  return map;
}

export function stats(state: State) {
  const byDay = minutesByDay(state.sessions);
  const today = new Date();
  const todayKey = dayKey(today);

  // Streak counts back from today, or from yesterday if today has no session yet.
  let streak = 0;
  const cursor = new Date(today);
  if (!byDay.has(todayKey)) cursor.setDate(cursor.getDate() - 1);
  while (byDay.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  const totalMinutes = state.sessions.reduce((sum, s) => sum + s.seconds, 0) / 60;
  return {
    streak,
    totalMinutes: Math.round(totalMinutes),
    sessionsCount: state.sessions.length,
    todayMinutes: Math.round(byDay.get(todayKey) ?? 0),
  };
}

export function lastDays(state: State, days = 7, locale = "zh-CN") {
  const byDay = minutesByDay(state.sessions);
  const out: { key: string; label: string; minutes: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    out.push({ key, label: d.toLocaleDateString(locale, { weekday: "narrow" }), minutes: Math.round(byDay.get(key) ?? 0) });
  }
  return out;
}
