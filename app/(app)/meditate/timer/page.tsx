"use client";

import { useEffect, useRef, useState } from "react";
import { formatClock, SOUNDSCAPES } from "@/lib/content";
import { keepScreenOn, playBell, setMediaSession, soundscapeUrl, type SoundscapeId } from "@/lib/audio";
import { addSession, updateChoices, useStore } from "@/lib/store";
import { MUSIC, musicUrl } from "@/lib/guided";
import PlantFlow from "@/components/PlantFlow";
import { useI18n } from "@/lib/i18n";

const DURATIONS = [3, 5, 10, 15, 20, 30];
const INTERVALS = [
  { value: 0, label: "None" },
  { value: 2, label: "Every 2 min" },
  { value: 5, label: "Every 5 min" },
];

type Status = "idle" | "running" | "paused" | "done";

export default function MeditatePage() {
  const { t } = useI18n();
  const saved = useStore().settings.choices?.silent;
  const [minutes, setMinutes] = useState(10);
  const [interval, setIntervalMin] = useState(0);
  const [ambient, setAmbient] = useState<SoundscapeId | `music:${string}` | "none">("music:flow");
  const [status, setStatus] = useState<Status>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [plant, setPlant] = useState<{ title: string; seconds: number } | null>(null);

  // Elapsed time is accumulated across pauses: banked seconds plus the current running stretch.
  const bankedRef = useRef(0);
  const resumedAtRef = useRef(0);
  const lastBellRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const releaseWake = useRef<() => void>(() => {});

  const total = minutes * 60;

  useEffect(() => {
    if (status !== "running") return;
    const id = window.setInterval(() => {
      const t = bankedRef.current + (performance.now() - resumedAtRef.current) / 1000;
      if (t >= total) {
        complete();
        return;
      }
      if (interval > 0) {
        const bellNo = Math.floor(t / (interval * 60));
        if (bellNo > lastBellRef.current) {
          lastBellRef.current = bellNo;
          playBell(330, 0.18);
        }
      }
      setElapsed(t);
    }, 250);
    return () => window.clearInterval(id);
  }, [status, total, interval]);

  useEffect(
    () => () => {
      audioRef.current?.pause();
      releaseWake.current();
    },
    [],
  );

  function ambientAudio(): HTMLAudioElement | null {
    if (ambient === "none") return null;
    if (!audioRef.current) audioRef.current = new Audio();
    const a = audioRef.current;
    const url = ambient.startsWith("music:") ? musicUrl(ambient.slice(6) as (typeof MUSIC)[number]["id"]) : soundscapeUrl(ambient as SoundscapeId);
    if (a.src !== url) a.src = url;
    a.loop = true;
    a.volume = ambient.startsWith("music:") ? 0.7 : 0.35;
    return a;
  }

  // Remembered setup (K20): applied once when the stored value arrives, saved when the session starts.
  const restored = useRef(false);
  useEffect(() => {
    if (restored.current || !saved) return;
    restored.current = true;
    if (DURATIONS.includes(saved.minutes)) setMinutes(saved.minutes);
    if (INTERVALS.some((i) => i.value === saved.interval)) setIntervalMin(saved.interval);
    setAmbient(saved.ambient as typeof ambient);
  }, [saved]);

  async function start() {
    updateChoices((c) => ({ ...c, silent: { minutes, interval, ambient } }));
    bankedRef.current = 0;
    lastBellRef.current = 0;
    resumedAtRef.current = performance.now();
    setElapsed(0);
    setStatus("running");
    playBell();
    const a = ambientAudio();
    if (a) {
      void a.play().catch(() => {});
      setMediaSession(t("Meditation timer"), resume, pause);
    }
    releaseWake.current = await keepScreenOn();
  }

  function pause() {
    bankedRef.current += (performance.now() - resumedAtRef.current) / 1000;
    audioRef.current?.pause();
    setStatus("paused");
  }

  function resume() {
    resumedAtRef.current = performance.now();
    void audioRef.current?.play().catch(() => {});
    setStatus("running");
  }

  function stopEarly() {
    const t = status === "running" ? bankedRef.current + (performance.now() - resumedAtRef.current) / 1000 : bankedRef.current;
    end(t);
    // Halfway or more counts as finished; earlier plants nothing and says nothing.
    if (t >= total / 2) setPlant({ title: `Timer ${minutes} min`, seconds: t });
  }

  function complete() {
    playBell();
    window.setTimeout(() => playBell(196, 0.25), 2500);
    end(total);
    setPlant({ title: `Timer ${minutes} min`, seconds: total }); // only a finished session plants a flower
  }

  function end(seconds: number) {
    audioRef.current?.pause();
    releaseWake.current();
    addSession("meditate", `Timer ${minutes} min`, seconds);
    setElapsed(seconds);
    setStatus("done");
  }

  const active = status === "running" || status === "paused";
  const progress = active ? elapsed / total : status === "done" ? 1 : 0;
  const R = 46;
  const C = 2 * Math.PI * R;

  return (
    <>
      <h1>{t("Silent timer")}</h1>
      <p className="lead">{t("Sit comfortably, eyes closed or with a soft gaze. When your thoughts wander, simply return to the breath.")}</p>

      <div className="timer-face" role="timer" aria-live="off">
        <svg viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r={R} fill="none" stroke="var(--line)" strokeWidth="3" />
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            style={{ transition: "stroke-dashoffset 0.25s linear" }}
          />
        </svg>
        <div style={{ textAlign: "center" }}>
          <div className="time">{status === "done" ? "✓" : formatClock(active ? total - elapsed : total)}</div>
          <div className="small muted">
            {status === "paused" ? t("Paused") : status === "done" ? t("{n} min saved", { n: Math.round(elapsed / 60) }) : t("{n} minutes", { n: minutes })}
          </div>
        </div>
      </div>

      <div className="controls">
        {status === "idle" || status === "done" ? (
          <button className="btn" onClick={start}>
            {status === "done" ? t("Again") : t("Start")}
          </button>
        ) : (
          <>
            {status === "running" ? (
              <button className="btn" onClick={pause}>
                {t("Pause")}
              </button>
            ) : (
              <button className="btn" onClick={resume}>
                {t("Resume")}
              </button>
            )}
            <button className="btn secondary" onClick={stopEarly}>
              {t("Finish")}
            </button>
          </>
        )}
      </div>

      {!active && (
        <>
          <h2>{t("Length")}</h2>
          <div className="chips">
            {DURATIONS.map((m) => (
              <button key={m} className="chip" aria-pressed={m === minutes} onClick={() => setMinutes(m)}>
                {t("{n} min", { n: m })}
              </button>
            ))}
          </div>

          <h2>{t("Interval bell")}</h2>
          <div className="chips">
            {INTERVALS.map((i) => (
              <button key={i.value} className="chip" aria-pressed={i.value === interval} onClick={() => setIntervalMin(i.value)}>
                {t(i.label)}
              </button>
            ))}
          </div>

          <h2>{t("Music or background sound")}</h2>
          <div className="chips">
            <button className="chip" aria-pressed={ambient === "none"} onClick={() => setAmbient("none")}>
              {t("Silence")}
            </button>
            {MUSIC.map((m) => (
              <button key={m.id} className="chip" aria-pressed={ambient === `music:${m.id}`} onClick={() => setAmbient(`music:${m.id}`)}>
                ♪ {t(m.name)}
              </button>
            ))}
            {SOUNDSCAPES.map((s) => (
              <button key={s.id} className="chip" aria-pressed={ambient === s.id} onClick={() => setAmbient(s.id)}>
                {t(s.name)}
              </button>
            ))}
          </div>
        </>
      )}
      {plant && <PlantFlow kind="meditate" title={plant.title} seconds={plant.seconds} onDone={() => setPlant(null)} />}
    </>
  );
}
