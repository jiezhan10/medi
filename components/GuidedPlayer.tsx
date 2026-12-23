"use client";

import { sceneOfPart } from "@/lib/scenes";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { cues, type Voice } from "@/lib/guided";
import type { GuidedSession } from "@/lib/session";
import { formatClock } from "@/lib/content";
import { useI18n } from "@/lib/i18n";
import { addSession, updateSettings } from "@/lib/store";
import { partOfHour, type Part } from "@/lib/flowers";
import PlantFlow from "./PlantFlow";
import SessionFrame, { PauseButton, TimeBar } from "./SessionFrame";
import { OpeningFlower, sessionKind, type SessionKind } from "./SessionFlowers";

function readCaptionsPref() {
  try {
    return window.localStorage.getItem("nasma:captions") !== "off";
  } catch {
    return true;
  }
}

// Meditation opens in five calm stages over the whole session and is completely still in between (spec 4.2).
// Each change takes 1.2 s, ease-in-out. The start times are 0, 25, 50 and 75 percent; the full bloom comes at the end.
export const STAGES = [0.12, 0.4, 0.7, 0.9, 1.0];
const KIND: Record<Part, SessionKind> = { morning: sessionKind("morning"), noon: sessionKind("noon"), night: sessionKind("night") };
const HAND: Record<Part, string> = { morning: "morning, guided", noon: "midday, guided", night: "evening, guided" };

export function stageAt(progress: number) {
  if (progress >= 1) return 4;
  if (progress >= 0.75) return 3;
  if (progress >= 0.5) return 2;
  if (progress >= 0.25) return 1;
  return 0;
}

const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** Moves `value` to `target` over `ms` with ease-in-out, once per change. Nothing moves in between. */
export function useTween(target: number, ms: number) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  const cur = useRef(target);
  useEffect(() => {
    if (cur.current === target) return;
    from.current = cur.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      cur.current = from.current + (target - from.current) * ease(k);
      setValue(cur.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

export default function GuidedPlayer({
  session,
  voice,
  musicVolume,
  onClose,
}: {
  session: GuidedSession;
  voice: Voice;
  musicVolume: number;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const snap = useSyncExternalStore(session.subscribe, () => session.snapshot, () => session.snapshot);
  const [captions, setCaptions] = useState(true);
  const [vol, setVol] = useState(musicVolume);
  const [reduce, setReduce] = useState(false);
  // The theme is the one in force when the session starts, and stays for the whole session.
  const [theme] = useState<Part>(() => partOfHour(new Date().getHours()));
  const { topic, minutes } = session;
  const timeline = useMemo(() => cues(topic.id, minutes, voice), [topic.id, minutes, voice]);

  useEffect(() => {
    setCaptions(readCaptionsPref());
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Lock page scroll while the player covers the screen; close on Escape.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") leave();
      if (e.key === " " && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        session.toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  // Log the session once it finishes.
  useEffect(() => {
    if (snap.ended) addSession("meditate", `${topic.title} · ${minutes} min`, Math.max(session.listenedSeconds, snap.duration * 0.9));
  }, [snap.ended, topic.title, minutes, session, snap.duration]);

  // Leaving: before the halfway mark nothing is planted and nothing is said. At or after halfway the session
  // counts as finished and the flowers are offered as usual.
  const logged = useRef(false);
  function leave() {
    const s = session.snapshot;
    if (!s.ended && s.duration && s.time / s.duration >= 0.5) {
      if (!logged.current) {
        logged.current = true;
        addSession("meditate", `${topic.title} · ${minutes} min`, session.listenedSeconds);
      }
      session.pause();
      setShowPlant(true);
      return;
    }
    close();
  }

  function close() {
    if (!session.snapshot.ended && !logged.current) addSession("meditate", `${topic.title} · ${minutes} min`, session.listenedSeconds);
    // Close with X: everything fades out over 1 s, then stops (K21). Already silent (paused or finished): stop at once.
    if (session.snapshot.playing) session.fadeOutAndDestroy(onClose);
    else {
      session.destroy();
      onClose();
    }
  }

  function toggleCaptions() {
    const next = !captions;
    setCaptions(next);
    try {
      window.localStorage.setItem("nasma:captions", next ? "on" : "off");
    } catch {
      // Ignore storage errors.
    }
  }

  function changeVol(v: number) {
    setVol(v);
    session.setMusicVolume(v);
    updateSettings({ musicVolume: v });
  }

  const progress = snap.duration ? Math.min(1, snap.time / snap.duration) : 0;
  const stage = stageAt(progress);
  // Reduced motion: the stage still changes, but in a quick 300 ms step instead of a slow opening.
  const o = useTween(STAGES[stage], reduce ? 300 : 1200);

  // Finish (spec 4.5): the flower reaches full bloom and holds for a second, then the plant screen fades in.
  const [showPlant, setShowPlant] = useState(false);
  useEffect(() => {
    if (!snap.ended) return;
    const id = window.setTimeout(() => setShowPlant(true), 2200);
    return () => window.clearTimeout(id);
  }, [snap.ended]);

  // Current caption: the latest phrase that started, shown for a reading-length window.
  let caption = "";
  for (const [start, idx] of timeline) {
    if (start > snap.time) break;
    const text = topic.phrases[idx] ?? "";
    const showFor = Math.max(7, text.length / 9 + 4);
    caption = snap.time - start < showFor ? text : "";
  }

  const kind = KIND[theme];
  const sub = snap.error ? t("Loading error") : snap.loading && !snap.playing ? t("Loading...") : t("{n} min guided", { n: minutes });

  if (showPlant) {
    return (
      <div className="player plain" data-theme={sceneOfPart(theme).theme}>
        <PlantFlow kind="meditate" title={`${topic.title} · ${minutes} min`} seconds={snap.ended ? Math.max(session.listenedSeconds, snap.duration * 0.9) : session.listenedSeconds} onDone={close} />
      </div>
    );
  }

  return (
    <SessionFrame
      theme={theme}
      hand={HAND[theme]}
      label={`${t(topic.title)}, ${t("{n} minutes", { n: minutes })}`}
      onClose={leave}
      right={
        <button className="session-icon small" onClick={toggleCaptions} aria-pressed={captions} aria-label={captions ? t("Hide captions") : t("Show captions")} title={t("Captions")}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden style={{ opacity: captions ? 1 : 0.45 }}>
            <rect x="3" y="5" width="18" height="14" rx="3" />
            <path d="M10.5 10.2a2 2 0 1 0 0 3.6M16.5 10.2a2 2 0 1 0 0 3.6" />
          </svg>
        </button>
      }
      footer={
        <>
          <TimeBar elapsed={snap.time} total={snap.duration} format={formatClock} />
          <div className="session-controls" dir="ltr">
            <button className="session-skip" onClick={() => session.skip(-15)} aria-label={t("Back 15 seconds")}>
              -15
            </button>
            <PauseButton playing={snap.playing} onClick={() => (snap.ended ? undefined : session.toggle())} labelPause={t("Pause")} labelPlay={t("Play")} />
            <button className="session-skip" onClick={() => session.skip(15)} aria-label={t("Forward 15 seconds")}>
              +15
            </button>
          </div>
          {session.hasMusic && (
            <label className="mixer session-mixer">
              <span>{t("Music")}</span>
              <input type="range" min={0} max={1} step={0.05} value={vol} onChange={(e) => changeVol(Number(e.target.value))} aria-label={t("Music volume")} />
            </label>
          )}
        </>
      }
    >
      <div className={`med-flower ${kind === "sweetpea" ? "stemmed" : ""}`} role="timer" aria-label={t("{time} left", { time: formatClock(Math.max(0, snap.duration - snap.time)) })}>
        <OpeningFlower kind={kind} o={o} />
      </div>
      <h2 className="session-title">{t(topic.title)}</h2>
      <p className="session-sub">{sub}</p>
      <p className={`caption session-caption ${captions && caption ? "" : "hidden"}`} aria-live="polite" lang="zh-Hans" dir="ltr">
        {captions ? caption : ""}
      </p>
    </SessionFrame>
  );
}
