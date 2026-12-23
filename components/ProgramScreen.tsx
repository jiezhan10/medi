"use client";

import { sceneOfPart } from "@/lib/scenes";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { MUSIC, musicUrl, sessionUrl, topic as findTopic, type Minutes, type MusicId, type Voice, VOICES } from "@/lib/guided";
import { program, type ProgramDef } from "@/lib/programs";
import { GuidedSession } from "@/lib/session";
import { addSession, updateSettings, useStore } from "@/lib/store";
import { rememberProgramStart, resolveMinutes, resolveMusic, resolveVoice, type MusicChoice } from "@/lib/choices";
import { formatClock } from "@/lib/content";
import { keepScreenOn } from "@/lib/audio";
import { HEADS_OF, type HeadId } from "@/lib/heads";
import { partOfHour, type Part } from "@/lib/flowers";
import GuidedPlayer, { STAGES, stageAt, useTween } from "./GuidedPlayer";
import FlowerHead from "./FlowerHead";
import Icon from "./Icon";
import OfflineIcon from "./OfflineIcon";
import PageBar from "./PageBar";
import PlantFlow from "./PlantFlow";
import SessionFrame, { PauseButton, TimeBar } from "./SessionFrame";
import { OpeningFlower, sessionKind, type SessionKind } from "./SessionFlowers";
import Sheet from "./Sheet";

/**
 * Meditate program, level 3 (K18): length chips, "Voice and music" row, offline icon, Start.
 * One layout for every program, for Falling asleep (eyebrow "Sleep") and for the Silent timer (no voice or music).
 * Everything the screen shows comes from lib/programs.ts, so a program only appears with the lengths and voices it has.
 */
export default function ProgramScreen({ programId }: { programId: string }) {
  const p = program(programId)!;
  const { t } = useI18n();
  const { settings } = useStore();
  const [part, setPart] = useState<Part>("morning");
  const [ready, setReady] = useState(false);
  // What is remembered (K20) unless the user has just picked something on this screen.
  const [pick, setPick] = useState<{ minutes?: number; voice?: Voice; music?: MusicChoice }>({});
  useEffect(() => {
    setPart(partOfHour(new Date().getHours()));
    // A link can carry a length (?min=5), for example the Begin button on Today.
    const m = Number(new URLSearchParams(window.location.search).get("min"));
    if (p.lengths.includes(m)) setPick((x) => ({ ...x, minutes: m }));
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const minutes = (pick.minutes ?? resolveMinutes(settings.choices, p)) as Minutes;
  const voice = pick.voice && p.voices.includes(pick.voice) ? pick.voice : resolveVoice(settings, p);
  const music = pick.music ?? resolveMusic(settings.choices);

  const [sheet, setSheet] = useState(false);
  const [session, setSession] = useState<GuidedSession | null>(null);
  const [silent, setSilent] = useState(false);

  const back = p.eyebrow === "Sleep" ? "/sleep/" : "/meditate/";
  const musicName = music === "none" ? "No music" : MUSIC.find((m) => m.id === music)!.name;
  const voiceName = VOICES.find((v) => v.id === voice)?.label ?? "";
  const topic = p.topic ? findTopic(p.topic) : undefined;

  function start() {
    // Created inside the tap so phones allow audio to start. Choices are saved now, not when the sheet closes.
    rememberProgramStart(p, minutes, p.voiceAndMusic ? voice : undefined, p.voiceAndMusic ? music : undefined);
    if (!topic) {
      setSilent(true);
      return;
    }
    const s = new GuidedSession(topic, minutes, voice, music, settings.musicVolume);
    s.start();
    setSession(s);
  }

  // Recently used and the Play button on the Meditate card open this screen with ?go=1: start at once.
  const auto = useRef(false);
  useEffect(() => {
    if (!ready || auto.current) return;
    if (new URLSearchParams(window.location.search).get("go") === "1") {
      auto.current = true;
      start();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const offlineUrls = useMemo(() => (topic ? [sessionUrl(topic.id, minutes, voice), ...(music === "none" ? [] : [musicUrl(music)])] : []), [topic, minutes, voice, music]);

  return (
    <>
      <div className="pcol program-screen">
        <PageBar back={back} right={topic ? <OfflineIcon urls={offlineUrls} /> : undefined} />
        <p className="caps eyebrow-line">{t(p.eyebrow)}</p>
        <h1>{t(p.name)}</h1>
        <p className="program-intro">{t(p.intro)}</p>
        <div className="program-head" aria-hidden>
          <FlowerHead head={p.head[part]} part={part} size={150} />
        </div>

        <h2 className="label">{t("Length")}</h2>
        <div className="chips-row" role="group" aria-label={t("Length")}>
          {p.lengths.map((m) => (
            <button key={m} className="chip" aria-pressed={m === minutes} onClick={() => setPick((x) => ({ ...x, minutes: m }))}>
              {t("{n} min", { n: m })}
            </button>
          ))}
        </div>

        {p.voiceAndMusic && (
          <button className="list-row value-row" onClick={() => setSheet(true)} aria-haspopup="dialog">
            <span className="lr-text">
              <b>{t("Voice and music")}</b>
              <small>
                {t(voiceName)} · {t(musicName)}
              </small>
            </span>
            <Icon name="chevron-right" size={20} />
          </button>
        )}
        <p className="program-note">{p.voiceAndMusic ? t("Headphones help. It also works with the screen off.") : t("Sit comfortably. Nothing will play.")}</p>
      </div>
      <div className="start-bar">
        <button className="btn big block" onClick={start}>
          {t("Start")}
        </button>
      </div>

      {p.voiceAndMusic && (
        <Sheet open={sheet} onClose={() => setSheet(false)} title={t("Voice and music")}>
          <h3 className="label">{t("Voice")}</h3>
          <div className="chips-row" role="group" aria-label={t("Voice")}>
            {VOICES.filter((v) => p.voices.includes(v.id)).map((v) => (
              <button key={v.id} className="chip" aria-pressed={v.id === voice} onClick={() => setPick((x) => ({ ...x, voice: v.id }))}>
                {t(v.label)}
              </button>
            ))}
          </div>
          <h3 className="label">{t("Background music")}</h3>
          <div className="music-rows" role="group" aria-label={t("Background music")}>
            {MUSIC.map((m, i) => (
              <button key={m.id} className="list-row" aria-pressed={music === m.id} onClick={() => setPick((x) => ({ ...x, music: m.id }))}>
                <FlowerHead head={HEADS_OF[part][i % 5] as HeadId} part={part} size={44} />
                <span className="lr-text">
                  <b>{t(m.name)}</b>
                  <small>{t(m.description)}</small>
                </span>
              </button>
            ))}
            <button className="list-row" aria-pressed={music === "none"} onClick={() => setPick((x) => ({ ...x, music: "none" }))}>
              <span className="empty-dot" aria-hidden />
              <span className="lr-text">
                <b>{t("No music")}</b>
                <small>{t("Just the voice and the silence")}</small>
              </span>
            </button>
          </div>
          <button className="btn big block sheet-done" onClick={() => setSheet(false)}>
            {t("Done")}
          </button>
        </Sheet>
      )}

      {session && <GuidedPlayer session={session} voice={voice} musicVolume={settings.musicVolume} onClose={() => setSession(null)} />}
      {silent && <SilentSession minutes={minutes} onClose={() => setSilent(false)} />}
    </>
  );
}

// ---------------------------------------------------------------------------
// Silent timer session: no voice and no music. No bells, no ambient sound.
// Same frame and the same opening flower as the guided meditation. Not designed yet: built from the K18 suggestion.

const KIND: Record<Part, SessionKind> = { morning: sessionKind("morning"), noon: sessionKind("noon"), night: sessionKind("night") };
const HAND: Record<Part, string> = { morning: "morning, silence", noon: "midday, silence", night: "evening, silence" };

function SilentSession({ minutes, onClose }: { minutes: number; onClose: () => void }) {
  const { t } = useI18n();
  const [theme] = useState<Part>(() => partOfHour(new Date().getHours()));
  const total = minutes * 60;
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [plant, setPlant] = useState<{ seconds: number } | null>(null);
  const [reduce, setReduce] = useState(false);
  const banked = useRef(0);
  const resumedAt = useRef(performance.now());
  const wake = useRef<() => void>(() => {});
  const done = useRef(false);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    void keepScreenOn().then((r) => (wake.current = r));
    return () => wake.current();
  }, []);

  useEffect(() => {
    if (paused || plant) return;
    const id = window.setInterval(() => {
      const s = banked.current + (performance.now() - resumedAt.current) / 1000;
      if (s >= total) finish();
      else setElapsed(s);
    }, 250);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, plant, total]);

  const title = `Timer ${minutes} min`;
  function finish() {
    if (done.current) return;
    done.current = true;
    addSession("meditate", title, total);
    setElapsed(total);
    setPlant({ seconds: total });
  }
  function leave() {
    if (done.current) return;
    const s = paused ? banked.current : banked.current + (performance.now() - resumedAt.current) / 1000;
    done.current = true;
    addSession("meditate", title, s);
    // Before the halfway mark nothing is planted and nothing is said; at or after it counts as finished (F7).
    if (s >= total / 2) setPlant({ seconds: s });
    else onClose();
  }
  function toggle() {
    if (paused) {
      resumedAt.current = performance.now();
      setPaused(false);
    } else {
      banked.current += (performance.now() - resumedAt.current) / 1000;
      setPaused(true);
    }
  }

  const o = useTween(STAGES[stageAt(elapsed / total)], reduce ? 300 : 1200);
  const kind = KIND[theme];

  if (plant)
    return (
      <div className="player plain" data-theme={sceneOfPart(theme).theme}>
        <PlantFlow kind="meditate" title={title} seconds={plant.seconds} onDone={onClose} />
      </div>
    );

  return (
    <SessionFrame
      theme={theme}
      hand={HAND[theme]}
      label={`${t("Silent timer")}, ${t("{n} minutes", { n: minutes })}`}
      onClose={leave}
      footer={
        <>
          <TimeBar elapsed={elapsed} total={total} format={formatClock} />
          <div className="session-controls" dir="ltr">
            <PauseButton playing={!paused} onClick={toggle} labelPause={t("Pause")} labelPlay={t("Play")} />
          </div>
        </>
      }
    >
      <div className={`med-flower ${kind === "sweetpea" ? "stemmed" : ""}`} role="timer" aria-label={t("{time} left", { time: formatClock(Math.max(0, total - elapsed)) })}>
        <OpeningFlower kind={kind} o={o} />
      </div>
      <h2 className="session-title">{t("Silent timer")}</h2>
      <p className="session-sub">{paused ? t("Paused") : t("{n} minutes", { n: minutes })}</p>
    </SessionFrame>
  );
}
