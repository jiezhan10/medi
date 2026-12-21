"use client";

import Link from "next/link";
import Flower from "@/components/Flower";
import { DURATIONS, TOPICS, topic as findTopic } from "@/lib/guided";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import type { FlowerId } from "@/lib/flowers";

const TOPIC_FLOWER: Record<string, FlowerId> = { pregnancy: "hollyhock-m", manifest: "poppy", calm: "cornflower", body: "anemone", sleep: "iris", focus: "sweetpea" };

export default function PracticePage() {
  const { t } = useI18n();
  const { lastGuided } = useStore();
  const last = lastGuided && findTopic(lastGuided.topic) ? lastGuided : null;
  return (
    <>
      <h1>{t("Practice")}</h1>
      <p className="lead">{t("Breathe, meditate, or settle down to sleep.")}</p>

      <h2>{t("Breathe")}</h2>
      <Link href="/breathe/" className="row-link">
        <span><b>{t("Breathing")}</b><small>{t("Four exercises, one to ten minutes. A flower that moves with you.")}</small></span>
      </Link>

      <h2>{t("Meditate")}</h2>
      <div className="row-list">
        {TOPICS.map((x) => (
          <Link key={x.id} href={`/meditate/${x.id}/`} className="row-link">
            <Flower id={TOPIC_FLOWER[x.id] ?? "poppy"} height={40} className="row-flower" />
            <span>
              <b>{t(x.title)}</b>
              <small>{t(x.subtitle)} · {t("{list} minutes", { list: DURATIONS.join(" · ") })}</small>
            </span>
          </Link>
        ))}
        <Link href="/meditate/timer/" className="row-link">
          <span><b>{t("Silent timer")}</b><small>{t("Silence, opening and closing bells, interval bells and music or a background sound of your choice.")}</small></span>
        </Link>
      </div>

      <h2>{t("Sleep")}</h2>
      <Link href="/sleep/" className="row-link">
        <span><b>{t("Sleep sounds and wind-down")}</b><small>{t("Choose a sound or music, put the phone down and it switches off by itself. It keeps playing with the screen off.")}</small></span>
      </Link>

      {last && (
        <>
          <h2>{t("Recently used")}</h2>
          <Link href={`/meditate/${last.topic}/?min=${last.minutes}`} className="row-link">
            <span><b>{t(findTopic(last.topic)!.title)}</b><small>{t("{n} minutes", { n: last.minutes })}</small></span>
          </Link>
        </>
      )}
    </>
  );
}
