"use client";

import { useMemo, useState } from "react";
import FieldView from "@/components/FieldView";
import Flower from "@/components/Flower";
import MoodDot from "@/components/MoodDot";
import { flowerById, HERO, moodDef, partOfHour, type Part } from "@/lib/flowers";
import { dayKey, useStore, type Planting } from "@/lib/store";
import { useI18n } from "@/lib/i18n";

type Range = "week" | "month" | "all";
const SCALE: Record<Range, number> = { week: 1, month: 1, all: 0.4 };

export default function FieldPage() {
  const { t, locale } = useI18n();
  const { plantings, moods } = useStore();
  const [range, setRange] = useState<Range>("week");
  const [open, setOpen] = useState<Planting | null>(null);

  const shown = useMemo(() => {
    if (range === "all") return plantings;
    const from = Date.now() - (range === "week" ? 7 : 30) * 86_400_000;
    return plantings.filter((p) => new Date(p.at).getTime() >= from);
  }, [plantings, range]);

  const count: Record<Part, number> = { morning: 0, noon: 0, night: 0 };
  for (const p of shown) count[partOfHour(new Date(p.at).getHours())]++;

  const RANGES: { id: Range; label: string }[] = [
    { id: "week", label: "Week" },
    { id: "month", label: "Month" },
    { id: "all", label: "All time" },
  ];
  const heading =
    range === "week" ? t("{n} flowers this week", { n: shown.length }) : range === "month" ? t("{n} flowers this month", { n: shown.length }) : t("{n} flowers in all", { n: shown.length });

  // The mood saved for the day a flower was planted (read only, the last one of that day).
  const moodFor = (p: Planting) => {
    const k = dayKey(new Date(p.at));
    return moods.find((m) => dayKey(new Date(m.at)) === k);
  };
  const openMood = open ? moodFor(open) : undefined;
  const when = (iso: string) =>
    new Date(iso).toLocaleString(locale, { weekday: "long", hour: "numeric", minute: "2-digit", ...(range === "all" ? { month: "short", day: "numeric" } : {}) });

  return (
    <>
      <h1>{t("Your field")}</h1>
      <div className="seg" role="group" aria-label={t("Range")}>
        {RANGES.map((r) => (
          <button key={r.id} aria-pressed={range === r.id} onClick={() => setRange(r.id)}>
            {t(r.label)}
          </button>
        ))}
      </div>

      <div className="field-wrap" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
        <FieldView plantings={shown} scale={SCALE[range]} onSelect={setOpen} className="main-field" />
        {shown.length === 0 && <p className="hand field-empty">{t("bare ground, for now")}</p>}
      </div>

      <h2 className="field-count">{heading}</h2>
      <p className="field-break">
        <span><Flower id={HERO.morning} height={20} stemless /> {t("{n} mornings", { n: count.morning })}</span>
        <span><Flower id={HERO.noon} height={20} stemless /> {t("{n} noons", { n: count.noon })}</span>
        <span><Flower id="iris" height={20} stemless /> {t("{n} nights", { n: count.night })}</span>
      </p>

      {open && (
        <div className="sheet-wrap" onClick={() => setOpen(null)}>
          <div className="sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <span className="sheet-grip" aria-hidden />
            <div className="sheet-head">
              <span className="sheet-flower"><Flower id={open.flower as never} height={64} /></span>
              <div>
                <h2>{when(open.at)}</h2>
                <p className="muted">{t(open.title)} · {t("{n} min", { n: Math.max(1, Math.round(open.seconds / 60)) })}</p>
                <p className="small muted">{t(flowerById(open.flower).name)}</p>
              </div>
            </div>
            {openMood && (
              <div className="sheet-mood">
                <MoodDot color={moodDef(openMood.mood).color} size={26} />
                <span>
                  <small className="eyebrow">{t("Mood that day")}</small>
                  <b>{t(moodDef(openMood.mood).name)}</b>
                </span>
              </div>
            )}
            <p className="hand">{t("saved that day, it stays as it was")}</p>
          </div>
        </div>
      )}
    </>
  );
}
