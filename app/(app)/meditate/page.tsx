"use client";

import Link from "next/link";
import { asset, DURATIONS, TOPICS } from "@/lib/guided";
import { useI18n } from "@/lib/i18n";

export default function MeditateHub() {
  const { t, lang } = useI18n();
  return (
    <>
      <section className="page-hero">
        <img src={asset("img/hero-day.webp")} alt="" />
        <div className="ph-copy">
          <p className="eyebrow" style={{ color: "#fff", opacity: 0.85 }}>
            {t("Guided meditation")}
          </p>
          <h1>{t("Slow down, breathe, come back to yourself")}</h1>
          <p>{t("Five journeys in a soft voice, with original music underneath. Pick a length and begin.")}</p>
        </div>
      </section>

      <div className="topic-list">
        {TOPICS.map((x) => (
          <Link key={x.id} href={`/meditate/${x.id}/`} className="topic-row">
            <img src={asset(x.image)} alt="" loading="lazy" />
            <div>
              <b>{t(x.title)}</b>
              <span>{t(x.subtitle)}</span>
              <div className="durs">{t("{list} minutes · female or male voice", { list: DURATIONS.join(" · ") })}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="section-head">
        <h2>{t("No guidance")}</h2>
      </div>
      <Link href="/meditate/timer/" className="topic-row">
        <img src={asset("img/card-timer.webp")} alt="" loading="lazy" />
        <div>
          <b>{t("Silent timer")}</b>
          <span>{t("Silence, opening and closing bells, interval bells and music or a background sound of your choice.")}</span>
        </div>
      </Link>
    </>
  );
}
