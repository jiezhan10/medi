"use client";

import { useCallback, useSyncExternalStore } from "react";
import { EN } from "./dict-en";
import { ZH } from "./dict-zh";
import { BRAND } from "./brand";

export type Lang = "zh" | "en";

export const DEFAULT_LANG: Lang = "zh";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "zh", label: "中文" },
  { id: "en", label: "English" },
];

const KEY = "nasma:lang";
const EVENT = "nasma:lang";
let cache: Lang | null = null;

function detect(): Lang {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Storage blocked: fall through to the browser language.
  }
  return DEFAULT_LANG;
}

function read(): Lang {
  if (!cache) cache = detect();
  return cache;
}

// Both supported languages read left to right.
export function dirOf(_lang: Lang) {
  return "ltr";
}

/** The language tag for the page: Simplified Chinese picks the mainland glyph forms and the Chinese type rules. */
export function htmlLang(lang: Lang) {
  return lang === "zh" ? "zh-Hans" : "en";
}

export function applyDocument(lang: Lang) {
  const el = document.documentElement;
  el.lang = htmlLang(lang);
  el.dir = dirOf(lang);
  document.title = BRAND[lang];
}

export function setLang(lang: Lang) {
  cache = lang;
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    // Ignore storage errors.
  }
  applyDocument(lang);
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_LANG);
}

const DICT: Record<Lang, Record<string, string>> = { en: EN, zh: ZH };

/** The English source text is the key. Each language looks it up and falls back to the key itself. {name} placeholders are filled from vars. */
export function tr(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  const base = DICT[lang][key] ?? key;
  if (!vars) return base;
  return base.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}

export function useI18n() {
  const lang = useLang();
  const t = useCallback((key: string, vars?: Record<string, string | number>) => tr(lang, key, vars), [lang]);
  const locale = lang === "zh" ? "zh-CN" : "en-US";
  return { lang, t, dir: dirOf(lang), locale, brand: BRAND[lang] };
}
