"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Flower from "@/components/Flower";
import Icon from "@/components/Icon";
import { BREATH_PATTERNS } from "@/lib/content";
import { recentItems, useChoices } from "@/lib/choices";
import { partOfHour, type FlowerId, type Part } from "@/lib/flowers";
import { useI18n } from "@/lib/i18n";
import { CARD_FLOWER, program } from "@/lib/programs";
import { sleepSound } from "@/lib/sleep-sounds";
import type { RecentItem } from "@/lib/store";

/** Practice, level 1 (K13): Recently used, then the three cards Breathe, Meditate, Sleep. Each card grows a flower that follows the hour. */
export default function PracticePage() {
  const { t } = useI18n();
  const choices = useChoices();
  const [part, setPart] = useState<Part>("morning");
  useEffect(() => setPart(partOfHour(new Date().getHours())), []);
  const recent = recentItems(choices);

  const cards: { href: string; name: string; line: string; flower: FlowerId; key: string }[] = [
    { key: "breathe", href: "/breathe/", name: "Breathe", line: "5 breathing exercises", flower: CARD_FLOWER.breathe[part] },
    { key: "meditate", href: "/meditate/", name: "Meditate", line: "5 guided programs", flower: CARD_FLOWER.meditate[part] },
    { key: "sleep", href: "/sleep/", name: "Sleep", line: "Falling asleep, or sounds", flower: CARD_FLOWER.sleep[part] },
  ];

  return (
    <div className="pcol practice">
      <h1>{t("Practice")}</h1>
      <p className="lead">{t("Breathe, meditate, or sleep.")}</p>

      {recent.length > 0 && (
        <section className="recent" aria-labelledby="recent-h">
          <h2 id="recent-h" className="label">
            {t("Recently used")}
          </h2>
          <ul className="recent-list">
            {recent.map((r) => (
              <RecentTile key={`${r.kind}-${r.id}`} item={r} />
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="practices-h" className={`practices ${recent.length ? "" : "tall"}`}>
        <h2 id="practices-h" className="label">
          {t("Practices")}
        </h2>
        <ul className="practice-cards">
          {cards.map((c) => (
            <li key={c.key}>
              <Link href={c.href} className="practice-card">
                <span className="pc-flower" aria-hidden>
                  <Flower id={c.flower} />
                </span>
                <span className="pc-text">
                  <b>{t(c.name)}</b>
                  <small>{t(c.line)}</small>
                </span>
                <Icon name="chevron-right" size={22} className="pc-chev" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function RecentTile({ item }: { item: RecentItem }) {
  const { t } = useI18n();
  let name = "";
  let kind = "";
  let href = "";
  if (item.kind === "breathe") {
    name = BREATH_PATTERNS.find((x) => x.id === item.id)!.name;
    kind = "Breathe";
    href = `/breathe/?go=1`;
  } else if (program(item.id)) {
    const p = program(item.id)!;
    name = p.name;
    kind = p.eyebrow;
    href = p.id === "silent" ? `/meditate/timer/?go=1` : `/meditate/${p.id}/?go=1`;
  } else {
    name = sleepSound(item.id)!.name;
    kind = "Sleep";
    href = `/sleep/sounds/?go=${item.id}`;
  }
  const length = item.minutes ? t("{n} min", { n: item.minutes }) : item.kind === "sleep" && !program(item.id) ? t("No limit") : "";
  return (
    <li>
      <Link href={href} className="recent-tile">
        <span>
          <span className="rt-kind">{t(kind)}</span>
          <span className="rt-name">{t(name)}</span>
        </span>
        <span className="rt-foot">
          <span>{length}</span>
          <span className="rt-play" aria-hidden>
            <Icon name="play" size={13} />
          </span>
        </span>
      </Link>
    </li>
  );
}
