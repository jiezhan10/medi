"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import FlowerHead from "@/components/FlowerHead";
import Icon from "@/components/Icon";
import PageBar from "@/components/PageBar";
import { partOfHour, type Part } from "@/lib/flowers";
import { useI18n } from "@/lib/i18n";
import { LIST_PROGRAMS, program, SUGGESTED } from "@/lib/programs";

/** Meditate, level 2 (K15): a card that follows the hour, then five equal program rows. */
export default function MeditatePage() {
  const { t } = useI18n();
  const [part, setPart] = useState<Part>("morning");
  useEffect(() => setPart(partOfHour(new Date().getHours())), []);
  const top = program(SUGGESTED[part])!;
  const href = (id: string) => (id === "silent" ? "/meditate/timer/" : `/meditate/${id}/`);

  return (
    <div className="pcol">
      <PageBar back="/practice/" />
      <h1>{t("Meditate")}</h1>
      <p className="lead">{t("Guided programs, or sit in silence.")}</p>

      {/* No eyebrow text on this card, on purpose (K15). Tapping the card opens the program; Play starts it at the last length. */}
      <div className="top-card">
        <Link href={href(top.id)} className="top-card-link" aria-label={t(top.name)} />
        <svg className="top-card-leaf" viewBox="0 0 100 100" aria-hidden>
          <use href="#leaf" width={100} height={100} style={{ "--p": "var(--track)", "--c": "var(--line)" } as React.CSSProperties} />
        </svg>
        <div className="tc-text">
          <h2>{t(top.name)}</h2>
          <p>{t(top.line)}</p>
        </div>
        <Link href={`${href(top.id)}?go=1`} className="tc-play" aria-label={`${t("Play")} ${t(top.name)}`}>
          <Icon name="play" size={18} />
        </Link>
      </div>

      <div className="list-head">
        <h2 className="label">{t("Programs")}</h2>
        <span>{t("5 to 20 min each")}</span>
      </div>
      <ul className="prog-list">
        {LIST_PROGRAMS.map((p) => (
          <li key={p.id}>
            <Link href={href(p.id)} className="list-row">
              <FlowerHead head={p.head[part]} part={part} size={44} />
              <span className="lr-text">
                <b>{t(p.name)}</b>
                <small>{t(p.line)}</small>
              </span>
              <Icon name="chevron-right" size={20} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
