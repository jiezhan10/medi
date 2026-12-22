"use client";

import { useEffect, useState } from "react";
import FlowerHead from "@/components/FlowerHead";
import Icon from "@/components/Icon";
import PageBar from "@/components/PageBar";
import PlantFlow from "@/components/PlantFlow";
import Sheet from "@/components/Sheet";
import { resolveSleepTimer, useChoices } from "@/lib/choices";
import { partOfHour, type Part } from "@/lib/flowers";
import { HEADS_OF } from "@/lib/heads";
import { useI18n } from "@/lib/i18n";
import { clearFinished, initSleepTimer, selectSound, setSleepTimer, togglePlay, useSleepPlayer } from "@/lib/sleep-player";
import { SLEEP_SOUNDS, SLEEP_TIMERS, sleepSound, type SleepSoundId } from "@/lib/sleep-sounds";

/** Sleep sounds, level 3 (K17): a list, the player at the bottom, the timer sheet. The tab bar is hidden here. */
export default function SleepSoundsPage() {
  const { t } = useI18n();
  const choices = useChoices();
  const player = useSleepPlayer();
  const [group, setGroup] = useState<"nature" | "music">("nature");
  const [part, setPart] = useState<Part>("morning");
  const [sheet, setSheet] = useState(false);

  useEffect(() => setPart(partOfHour(new Date().getHours())), []);
  const savedTimer = resolveSleepTimer(choices);
  useEffect(() => initSleepTimer(savedTimer), [savedTimer]);

  // The Switch follows the sound that is playing; Recently used opens a sound with ?go=<id>.
  useEffect(() => {
    if (player.sound) setGroup(sleepSound(player.sound)!.group);
    const go = new URLSearchParams(window.location.search).get("go");
    const s = go && sleepSound(go);
    if (s && !player.sound) {
      setGroup(s.group);
      selectSound(s.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const rows = SLEEP_SOUNDS.filter((s) => s.group === group);
  const now = player.sound ? sleepSound(player.sound) : null;
  const timerLabel = SLEEP_TIMERS.find((x) => x.value === player.timer)!;
  const chip = player.timer === 0 ? t("Timer · No limit") : t("Timer · {time}", { time: t(timerLabel.label) });

  return (
    <>
      <div className={`pcol sounds-screen ${now ? "has-player" : ""}`}>
        <PageBar back="/sleep/" />
        <h1>{t("Sleep sounds")}</h1>
        <p className="lead">{t("Pick one, then put the phone down.")}</p>

        <div className="switch2" role="group" aria-label={t("Sound type")}>
          <button aria-pressed={group === "nature"} onClick={() => setGroup("nature")}>
            {t("Nature")}
          </button>
          <button aria-pressed={group === "music"} onClick={() => setGroup("music")}>
            {t("Music")}
          </button>
        </div>

        <ul className="sound-list">
          {rows.map((s) => {
            const playing = player.sound === s.id;
            const idx = SLEEP_SOUNDS.findIndex((x) => x.id === s.id);
            return (
              <li key={s.id}>
                <button className={`list-row sound-row ${playing ? "on" : ""} ${playing && !player.playing ? "paused" : ""}`} aria-pressed={playing} onClick={() => selectSound(s.id as SleepSoundId)}>
                  <FlowerHead head={HEADS_OF[part][idx % 5]} part={part} size={44} />
                  <span className="lr-text">
                    <b>{t(s.name)}</b>
                    <small>{t(s.line)}</small>
                  </span>
                  {playing && (
                    <span className={`bars ${player.playing ? "" : "still"}`} aria-hidden>
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {!now && <p className="sounds-hint">{t("Choose a sound. It switches off by itself.")}</p>}
      </div>

      {now && (
        <div className="player-bar" role="region" aria-label={t("Player")}>
          <div className="pb-top">
            <span className="lr-text">
              <b>{t(now.name)}</b>
              <small>{player.playing ? t(now.line) : t("Paused")}</small>
            </span>
            <button className="round-play" onClick={togglePlay} aria-label={player.playing ? t("Pause") : t("Play")}>
              <Icon name={player.playing ? "pause" : "play"} size={24} />
            </button>
          </div>
          <div className="pb-bottom">
            <button className="chip" onClick={() => setSheet(true)} aria-haspopup="dialog">
              {chip}
            </button>
            <span className="pb-note">{t("Plays with the screen off")}</span>
          </div>
        </div>
      )}

      <Sheet open={sheet} onClose={() => setSheet(false)} title={t("Sleep timer")}>
        <p className="sheet-line">{t("The sound fades out when the time is up.")}</p>
        <div className="chips-row" role="group" aria-label={t("Sleep timer")}>
          {SLEEP_TIMERS.map((x) => (
            <button
              key={x.value}
              className="chip"
              aria-pressed={player.timer === x.value}
              onClick={() => {
                setSleepTimer(x.value);
                setSheet(false);
              }}
            >
              {t(x.label)}
            </button>
          ))}
        </div>
      </Sheet>

      {player.finished && <PlantFlow kind="sleep" title={player.finished.title} seconds={player.finished.seconds} onDone={clearFinished} />}
    </>
  );
}
