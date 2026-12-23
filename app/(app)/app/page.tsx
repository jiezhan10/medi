"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Flower from "@/components/Flower";
import type { CSSProperties } from "react";
import { dayKey, useStore } from "@/lib/store";
import { ART, flowersFor, partOfHour, type FlowerId, type Part } from "@/lib/flowers";
import { topic as findTopic, TOPICS, type TopicId } from "@/lib/guided";
import { sceneOfPart } from "@/lib/scenes";
import { useI18n } from "@/lib/i18n";

/** What to suggest right now. */
function suggestion(hour: number): { topic: TopicId; minutes: number } {
  if (hour >= 21 || hour < 5) return { topic: "sleep", minutes: 15 };
  if (hour < 11) return { topic: "manifest", minutes: 10 };
  if (hour >= 17) return { topic: "body", minutes: 15 };
  return { topic: "calm", minutes: 5 };
}

const COPY: Record<Part, { greet: string; head: string; card: string; later: { label: string; href: string }[] }> = {
  morning: {
    greet: "good morning",
    head: "Begin with one slow breath",
    card: sceneOfPart("morning").heroLine,
    later: [
      { label: "Calm", href: "/meditate/calm/" },
      { label: "Breathe", href: "/breathe/" },
      { label: "Sleep", href: "/sleep/" },
    ],
  },
  noon: {
    greet: "good afternoon",
    head: "Take a steady pause",
    card: sceneOfPart("noon").heroLine,
    later: [
      { label: "Focus", href: "/meditate/focus/" },
      { label: "Calm", href: "/meditate/calm/" },
      { label: "Sleep", href: "/sleep/" },
    ],
  },
  night: {
    greet: "good evening",
    head: "Let the day go",
    card: sceneOfPart("night").heroLine,
    later: [
      { label: "Body scan", href: "/meditate/body/" },
      { label: "Breathe", href: "/breathe/" },
      { label: "Sleep", href: "/sleep/" },
    ],
  },
};

// The hero meadow (spec 12): six stemmed flowers on a base line, big to small and tilted. Card is 342 wide, picture 190 high.
// `pick` is the index into the hour's four flowers (0 = the default, the largest).
const MEADOW = [
  { h: 184, x: 112, rot: -4, pick: 0 },
  { h: 146, x: 212, rot: 5, pick: 2 },
  { h: 172, x: 284, rot: -7, pick: 1 },
  { h: 134, x: 40, rot: 6, pick: 3 },
  { h: 114, x: 334, rot: 8, pick: 0 },
  { h: 100, x: 168, rot: -10, pick: 1 },
];

function meadowStyle(m: { h: number; x: number; rot: number }, symbol: string): CSSProperties {
  // Width is 0.62 x height; hollyhock is 60/200 and lavender 60/160 of the height.
  const w = m.h * (symbol === "holly" ? 0.3 : symbol === "lav" ? 0.375 : 0.62);
  return {
    left: `${((m.x - w / 2) / 342) * 100}cqw`,
    height: `${(m.h / 342) * 100}cqw`,
    width: `${(w / 342) * 100}cqw`,
    transform: `rotate(${m.rot}deg)`,
  };
}

function Leaf() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%" aria-hidden>
      <use href="#leaf" width={100} height={100} style={{ "--p": "var(--leaf)", "--c": "rgba(244,239,227,.5)" } as CSSProperties} />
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

export default function Today() {
  const { t, brand } = useI18n();
  const { plantings } = useStore();
  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => setHour(new Date().getHours()), []);

  const part = partOfHour(hour ?? 8);
  const copy = COPY[part];
  const sug = suggestion(hour ?? 8);
  const sugTopic = findTopic(sug.topic)!;
  const four = flowersFor(part);

  const today = dayKey(new Date());
  const firstByDay = new Map<string, FlowerId>();
  for (const p of [...plantings].reverse()) {
    const k = dayKey(new Date(p.at));
    if (!firstByDay.has(k)) firstByDay.set(k, p.flower as FlowerId);
  }

  return (
    <div className="today">
      <p className="hand greet">{t(copy.greet)}</p>
      <h1>{t(copy.head)}</h1>

      <section className="hero-card" aria-label={t("Suggested session")}>
        <div className="meadow" aria-hidden>
          <span className="leaf-l"><Leaf /></span>
          <span className="leaf-r"><Leaf /></span>
          {MEADOW.map((m, i) => (
            <span key={i} className="mf" style={meadowStyle(m, ART[four[m.pick].id].symbol)}>
              <Flower id={four[m.pick].id} height="100%" />
            </span>
          ))}
        </div>
        <div className="hero-card-body">
          <p className="eyebrow">
            {t(sugTopic.title)} · {t("{n} min", { n: sug.minutes })}
          </p>
          <h2>{t(copy.card)}</h2>
          <Link href={`/meditate/${sug.topic}/?min=${sug.minutes}`} className="btn begin">
            {t("Begin")}
          </Link>
        </div>
      </section>

      <h3 className="later-head">{t("For later today")}</h3>
      <div className="later-row">
        {copy.later.map((l, i) => (
          <Link key={l.href} href={l.href} className={`later later${i}`}>
            {t(l.label)}
          </Link>
        ))}
      </div>

      <div className="week-row">
        <span className="small muted">{t("This week")}</span>
        <span className="week-dots">
          {weekDays().map((k) => {
            const f = firstByDay.get(k);
            return f ? (
              <span key={k} className="wd planted"><Flower id={f} height={20} stemless /></span>
            ) : (
              <span key={k} className={`wd ${k === today ? "wd-today" : k < today ? "past" : "future"}`} />
            );
          })}
        </span>
      </div>

      <footer className="footer-note">
        <span>{t("{brand} is a personal wellbeing app and not a substitute for treatment. Your data is protected and synced to your account only.", { brand })}</span>
      </footer>
    </div>
  );
}
