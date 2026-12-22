"use client";

import Link from "next/link";
import Icon from "@/components/Icon";
import PageBar from "@/components/PageBar";
import { useI18n } from "@/lib/i18n";
import { sleepSound } from "@/lib/sleep-sounds";
import { useSleepPlayer } from "@/lib/sleep-player";

/** Sleep, level 2 (K16): two doors. A sound that is still playing stays reachable from here (K17, going back). */
export default function SleepPage() {
  const { t } = useI18n();
  const player = useSleepPlayer();
  const now = player.sound ? sleepSound(player.sound) : null;
  return (
    <div className="pcol">
      <PageBar back="/practice/" />
      <h1>{t("Sleep")}</h1>
      <p className="lead">{t("Wind down, or just sound.")}</p>

      <ul className="doors">
        <li>
          <Link href="/meditate/sleep/" className="door">
            <span className="door-top">
              <span className="caps">{t("Guided · 5 to 20 min")}</span>
              <Icon name="moon" size={22} />
            </span>
            <span>
              <b>{t("Falling asleep")}</b>
              <small>{t("Let the day go and sink slowly into deep sleep.")}</small>
            </span>
          </Link>
        </li>
        <li>
          <Link href="/sleep/sounds/" className="door">
            <span className="door-top">
              <span className="caps">{t("Sound only")}</span>
              <Icon name="sound-on" size={22} />
            </span>
            <span>
              <b>{t("Sleep sounds")}</b>
              <small>{t("Choose a sound, put the phone down. It switches off by itself.")}</small>
            </span>
          </Link>
        </li>
      </ul>

      {now && (
        <Link href="/sleep/sounds/" className="list-row now-row">
          <span className={`bars ${player.playing ? "" : "still"}`} aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="lr-text">
            <b>{t(now.name)}</b>
            <small>{player.playing ? t("Playing now") : t("Paused")}</small>
          </span>
          <Icon name="chevron-right" size={20} />
        </Link>
      )}
    </div>
  );
}
