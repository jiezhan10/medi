"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BREATH_PATTERNS, formatClock, type BreathPattern } from "@/lib/content";
import { keepScreenOn, playBell, playBreathCue, vibrate } from "@/lib/audio";
import { addSession, updateSettings, useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import Flower from "@/components/Flower";
import PlantFlow from "@/components/PlantFlow";
import SessionFrame, { PauseButton, ReplayIcon, SoundIcon, TimeBar } from "@/components/SessionFrame";
import { BreathFlower, type SessionKind } from "@/components/SessionFlowers";
import { HERO, partOfHour, type Part } from "@/lib/flowers";

const DURATIONS = [1, 3, 5, 10];

// Breath loop (spec 3.2): the flower scales between 0.84 (breathed out) and 1.05 (breathed in) with ease-in-out.
const OUT_SCALE = 0.84;
const IN_SCALE = 1.05;
const EASE = "cubic-bezier(0.42, 0, 0.58, 1)";

const KIND: Record<Part, SessionKind> = { morning: "poppy", noon: "sweetpea", night: "iris" };
const HAND: Record<Part, string> = { morning: "morning breath", noon: "midday light", night: "evening stillness" };
const SUB: Record<Part, string> = { morning: "four slow counts", noon: "steady, open breaths", night: "long, slow exhales" };

function phaseAt(pattern: BreathPattern, elapsed: number) {
  const cycle = pattern.phases.reduce((sum, p) => sum + p.seconds, 0);
  let pos = elapsed % cycle;
  for (let i = 0; i < pattern.phases.length; i++) {
    const p = pattern.phases[i];
    if (pos < p.seconds) return { index: i, phase: p, remaining: p.seconds - pos, cycleNo: Math.floor(elapsed / cycle) };
    pos -= p.seconds;
  }
  return { index: 0, phase: pattern.phases[0], remaining: pattern.phases[0].seconds, cycleNo: 0 };
}

export default function BreathePage() {
  const { t } = useI18n();
  const { settings } = useStore();
  const [patternId, setPatternId] = useState(BREATH_PATTERNS[0].id);
  const [minutes, setMinutes] = useState(3);
  // The theme is decided by the clock when the session starts and stays for the whole session.
  const [theme, setTheme] = useState<Part | null>(null);
  const [part, setPart] = useState<Part>("morning");
  const [paused, setPaused] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [plant, setPlant] = useState<{ title: string; seconds: number } | null>(null);
  const [anim, setAnim] = useState({ scale: OUT_SCALE, dur: 0 });
  const [frozen, setFrozen] = useState(OUT_SCALE);
  const [reduce, setReduce] = useState(false);
  const [epoch, setEpoch] = useState(0); // bumps on replay so the loop restarts from 0.84

  const bankedRef = useRef(0);
  const resumedAtRef = useRef(0);
  const lastPhaseKey = useRef("");
  const releaseWake = useRef<() => void>(() => {});
  const flowerRef = useRef<HTMLDivElement>(null);

  const pattern = useMemo(() => BREATH_PATTERNS.find((p) => p.id === patternId)!, [patternId]);
  const total = minutes * 60;
  const running = theme !== null;
  const current = phaseAt(pattern, elapsed);
  const phaseKey = `${current.cycleNo}-${current.index}`;

  useEffect(() => {
    setPart(partOfHour(new Date().getHours()));
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Clock: banked seconds plus the current running stretch, so pausing does not lose time.
  useEffect(() => {
    if (!running || paused) return;
    const id = window.setInterval(() => {
      const s = bankedRef.current + (performance.now() - resumedAtRef.current) / 1000;
      if (s >= total) complete();
      else setElapsed(s);
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, paused, total]);

  // Drive the flower: each phase moves to its target over the length of the phase (and, after a pause, over what is left of it).
  useEffect(() => {
    if (!running || paused) return;
    const target = current.phase.scale >= 1 ? IN_SCALE : OUT_SCALE;
    const id = window.setTimeout(() => setAnim({ scale: target, dur: Math.max(0.3, current.remaining) }), 30);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, paused, phaseKey, epoch]);

  // Sound and haptics on every phase change.
  useEffect(() => {
    if (!running || paused) return;
    if (phaseKey === lastPhaseKey.current) return;
    lastPhaseKey.current = phaseKey;
    if (settings.sound) playBreathCue(current.phase.cue, current.phase.seconds);
    if (settings.haptics) vibrate(current.phase.cue === "hold" ? 15 : 35);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, paused, phaseKey, settings.sound, settings.haptics]);

  useEffect(() => () => releaseWake.current(), []);

  async function start() {
    setTheme(partOfHour(new Date().getHours()));
    reset();
    releaseWake.current = await keepScreenOn();
  }

  function reset() {
    bankedRef.current = 0;
    resumedAtRef.current = performance.now();
    lastPhaseKey.current = "";
    setElapsed(0);
    setPaused(false);
    setEpoch((e) => e + 1);
    setAnim({ scale: OUT_SCALE, dur: 0 }); // starts at 0.84 and begins with an inhale
  }

  function togglePause() {
    if (paused) {
      resumedAtRef.current = performance.now();
      setPaused(false);
      return;
    }
    // Freeze the flower where it is: read its current scale, do not reset it.
    const el = flowerRef.current;
    if (el) {
      const m = new DOMMatrix(getComputedStyle(el).transform);
      setFrozen(m.a || 1);
    }
    bankedRef.current += (performance.now() - resumedAtRef.current) / 1000;
    setPaused(true);
  }

  function close() {
    // Stopped before the halfway mark: nothing is planted and nothing is said.
    // At or after the halfway mark the session counts as finished and offers the flowers as usual.
    const s = paused ? bankedRef.current : bankedRef.current + (performance.now() - resumedAtRef.current) / 1000;
    addSession("breathe", `Breathing: ${pattern.name}`, s); // stored in English, translated when shown
    end();
    if (s >= total / 2) setPlant({ title: `Breathing: ${pattern.name}`, seconds: s });
  }

  function end() {
    releaseWake.current();
    setTheme(null);
    setPaused(false);
    setElapsed(0);
  }

  function complete() {
    if (settings.sound) playBell(262, 0.25);
    addSession("breathe", `Breathing: ${pattern.name}`, total);
    end();
    // Only a finished session plants a flower.
    setPlant({ title: `Breathing: ${pattern.name}`, seconds: total });
  }

  const kind = KIND[theme ?? part];
  const stemmed = kind === "sweetpea";
  const flowerStyle = reduce
    ? { transform: "scale(1)" }
    : paused
      ? { transform: `scale(${frozen})`, transitionDuration: "0s" }
      : { transform: `scale(${anim.scale})`, transitionDuration: `${anim.dur}s` };

  return (
    <>
      <h1>{t("Breathing")}</h1>
      <p className="lead">{t("Pick an exercise and a length, and let the flower lead.")}</p>

      <div className="breath-preview">
        <Flower id={HERO[part]} height={150} stemless />
        <b>{t(pattern.name)}</b>
        <span className="muted">{t("{n} minutes", { n: minutes })}</span>
        <button className="btn" onClick={start}>
          {t("Start")}
        </button>
      </div>

      <h2>{t("Exercise")}</h2>
      <div className="pattern-list">
        {BREATH_PATTERNS.map((p) => (
          <button key={p.id} className="pattern" aria-pressed={p.id === patternId} onClick={() => setPatternId(p.id)}>
            <b>{t(p.name)}</b>
            <span>{t(p.description)}</span>
          </button>
        ))}
      </div>

      <h2>{t("Length")}</h2>
      <div className="chips">
        {DURATIONS.map((m) => (
          <button key={m} className="chip" aria-pressed={m === minutes} onClick={() => setMinutes(m)}>
            {t("{n} min", { n: m })}
          </button>
        ))}
      </div>

      <h2>{t("Settings")}</h2>
      <div className="card">
        <div className="toggle-row">
          <span>{t("Guide sound")}</span>
          <button className="switch" role="switch" aria-checked={settings.sound} aria-label={t("Guide sound")} onClick={() => updateSettings({ sound: !settings.sound })} />
        </div>
        <div className="toggle-row">
          <span>
            {t("Vibration")}
            <br />
            <span className="small muted">{t("Android only")}</span>
          </span>
          <button className="switch" role="switch" aria-checked={settings.haptics} aria-label={t("Vibration")} onClick={() => updateSettings({ haptics: !settings.haptics })} />
        </div>
      </div>

      {running && theme && (
        <SessionFrame
          theme={theme}
          hand={HAND[theme]}
          label={`${t("Breathing")}, ${t(pattern.name)}`}
          onClose={close}
          footer={
            <>
              <TimeBar elapsed={elapsed} total={total} format={formatClock} />
              <div className="session-controls">
                <button className="session-icon" onClick={() => reset()} aria-label={t("Replay")}>
                  <ReplayIcon />
                </button>
                <PauseButton playing={!paused} onClick={togglePause} labelPause={t("Pause")} labelPlay={t("Play")} />
                <button className="session-icon" onClick={() => updateSettings({ sound: !settings.sound })} aria-pressed={settings.sound} aria-label={t("Guide sound")}>
                  <SoundIcon on={settings.sound} />
                </button>
              </div>
            </>
          }
        >
          <div className={`breath-stage-flower ${stemmed ? "stemmed" : ""}`}>
            <div ref={flowerRef} className="breath-flower2" style={{ ...flowerStyle, transitionTimingFunction: EASE, transformOrigin: stemmed ? "50% 100%" : "50% 50%" }}>
              <BreathFlower kind={kind} />
            </div>
          </div>
          <h2 key={current.phase.label} className="session-instruction fade" aria-live="polite">
            {t(current.phase.label)}
          </h2>
          <p className="session-sub">{t(SUB[theme])}</p>
        </SessionFrame>
      )}

      {plant && <PlantFlow kind="breathe" title={plant.title} seconds={plant.seconds} onDone={() => setPlant(null)} />}
    </>
  );
}
