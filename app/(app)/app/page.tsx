"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import Flower from "@/components/Flower";
import HomeMeadow from "@/components/HomeMeadow";
import type { FlowerId } from "@/lib/flowers";
import { dayKey, useStore } from "@/lib/store";
import { suggestionOfHour } from "@/lib/home-clock";
import { LOOKS, type Paint, type Symbol9 } from "@/lib/home-scene";
import { sceneOfHour } from "@/lib/scenes";
import { useI18n } from "@/lib/i18n";

// Home (design system K4). Two clocks, never derived from each other (K4.2):
//   the look      = sceneOfHour(hour)      06:00, 11:00, 17:00  (colours, meadow, sun or moon, title, cards)
//   the suggestion = suggestionOfHour(hour) 05:00, 11:00, 17:00, 21:00 (eyebrow, length, greeting, "later" label)

const TITLE = { honey: "Begin with one slow breath", sage: "Take a steady pause", night: "Let the day go" } as const;

function paintVars(p: Paint): CSSProperties {
  const v: Record<string, string> = { "--p": p.p };
  if (p.p2) v["--p2"] = p.p2;
  if (p.c) v["--c"] = p.c;
  return v as CSSProperties;
}

function Head({ symbol, paint }: { symbol: Symbol9; paint: Paint }) {
  return (
    <svg viewBox="0 0 100 100" style={paintVars(paint)} aria-hidden>
      <use href={`#${symbol}`} width={100} height={100} />
    </svg>
  );
}

/** Monday to Sunday of this week as day keys. */
function weekDays() {
  const now = new Date();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return dayKey(d);
  });
}

const LETTERS = { en: ["M", "T", "W", "T", "F", "S", "S"], zh: ["一", "二", "三", "四", "五", "六", "日"] };

export default function Today() {
  const { t, brand, lang } = useI18n();
  const { plantings } = useStore();
  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => setHour(new Date().getHours()), []);

  const h = hour ?? 8;
  const look = sceneOfHour(h);
  const sug = suggestionOfHour(h);
  const cards = LOOKS[look.id].cards;

  const today = dayKey(new Date());
  const letters = LETTERS[lang === "zh" ? "zh" : "en"];
  // A flower planted a moment ago grows into today's ring (G14, state 6).
  const fresh = plantings.some((p) => Date.now() - new Date(p.at).getTime() < 60_000);
  const firstByDay = new Map<string, string>();
  for (const p of [...plantings].reverse()) {
    const k = dayKey(new Date(p.at));
    if (!firstByDay.has(k)) firstByDay.set(k, p.flower);
  }

  return (
    <div className="home" data-look={look.id} data-ready={hour !== null}>
      <HomeMeadow look={look.id} />
      <div className="home-stage">
        <p className="hand home-greet">{t(sug.greeting)}</p>
        <h1 className="home-title">{t(TITLE[look.id])}</h1>

        <p className="home-eyebrow">
          {t(sug.name)} · {t("{n} min", { n: sug.minutes })}
        </p>
        <Link href={`/meditate/${sug.topic}/?min=${sug.minutes}`} className="btn home-begin">
          {t("Begin")}
        </Link>

        <h3 className="home-later">{t(sug.tonight ? "For later tonight" : "For later today")}</h3>
        <div className="home-cards">
          {cards.map((c) => (
            <Link key={c.href} href={c.href} className="home-card">
              <Head symbol={c.symbol} paint={c.paint} />
              <span>
                <b>{t(c.name)}</b>
                <small>{t("{n} min", { n: c.minutes })}</small>
              </span>
            </Link>
          ))}
        </div>

        <div className="home-divider" />
        <div className="home-week">
          <span>{t("This week")}</span>
          <div className="home-days">
            {/* Only after mount: the exported page is built on one day, and hydration never repairs a stale class. */}
            {hour !== null && weekDays().map((k, i) => {
              const f = firstByDay.get(k);
              const state = k === today ? "today" : k < today ? "past" : "future";
              return (
                <div key={k} className={`home-day ${state}${f ? " planted" : ""}${f && k === today && fresh ? " fresh" : ""}`}>
                  <i>{f && <FlowerHead id={f} />}</i>
                  <u>{letters[i]}</u>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <footer className="footer-note">
        <span>{t("{brand} is a personal wellbeing app and not a substitute for treatment. Your data is protected and synced to your account only.", { brand })}</span>
      </footer>
    </div>
  );
}

function FlowerHead({ id }: { id: string }) {
  return <Flower id={id as FlowerId} height={20} stemless />;
}
