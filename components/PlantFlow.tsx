"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Flower from "./Flower";
import FieldView, { clampSpot, randomSpot } from "./FieldView";
import { flowersFor, MOODS, partOfHour, randomFlower, flowerById, type FlowerId } from "@/lib/flowers";
import { addMood, addPlanting, useStore, type SessionKind } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import MoodDot from "./MoodDot";
import Icon from "./Icon";

type Step = "choose" | "mood" | "place" | "done";

/**
 * After a finished session: choose a flower, say how you feel (optional), plant it in the field.
 * One finished session plants exactly one flower, then you land on the field. Closing the screen or tapping "Not now" plants a random
 * one of the four for the hour, so nothing is lost.
 */
export default function PlantFlow({
  kind,
  title,
  seconds,
  onDone,
}: {
  kind: SessionKind;
  title: string;
  seconds: number;
  onDone: () => void;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const { plantings } = useStore();
  // The hour the session ends decides which four flowers are offered.
  const part = useMemo(() => partOfHour(new Date().getHours()), []);
  const four = flowersFor(part);
  const [step, setStep] = useState<Step>("choose");
  const [flower, setFlower] = useState<FlowerId>(four[0].id);
  const [mood, setMood] = useState<number | null>(null);
  const [spot, setSpot] = useState(() => ({ x: 0.5, y: 0.78 }));
  const [grown, setGrown] = useState<string | null>(null);
  const planted = useRef(false);
  const fieldEl = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const week = useMemo(() => {
    const from = Date.now() - 7 * 86_400_000;
    return plantings.filter((p) => new Date(p.at).getTime() >= from);
  }, [plantings]);

  function plant(id: FlowerId, x: number, y: number) {
    if (planted.current) return;
    planted.current = true;
    addPlanting({ flower: id, x, y, kind, title, seconds: Math.round(seconds) });
    if (mood !== null) addMood(mood as 1 | 2 | 3 | 4 | 5);
    setGrown(id);
    setStep("done");
    // After the flower has grown, close the player and land on the field, where the new flower stands.
    window.setTimeout(() => {
      onDone();
      router.push("/field/");
    }, 1700);
  }

  function plantRandom() {
    const f = randomFlower(part);
    const s = randomSpot();
    plant(f.id, s.x, s.y);
  }

  // Closing with Escape counts as "Not now".
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && step !== "done") plantRandom();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  function moveTo(e: React.PointerEvent) {
    const el = fieldEl.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setSpot(clampSpot((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height));
  }

  const name = (id: string) => t(flowerById(id).name);

  return (
    <div className="plant" role="dialog" aria-modal="true" aria-label={t("Plant it")}>
      <div className="plant-in">
        {step === "choose" && (
          <>
            <p className="hand">{t("session complete")}</p>
            <h1>{t("Choose a flower")}</h1>
            <div className="flower-grid" role="radiogroup" aria-label={t("Choose a flower")}>
              {four.map((f) => (
                <button key={f.id} className="flower-opt" role="radio" aria-checked={flower === f.id} onClick={() => setFlower(f.id)}>
                  {flower === f.id && <span className="opt-check"><Icon name="check" size={16} /></span>}
                  <Flower id={f.id} height={124} />
                  <span>{t(f.name)}</span>
                </button>
              ))}
            </div>
            <p className="small muted plant-meta">
              {t(title)} · {t("{n} min", { n: Math.max(1, Math.round(seconds / 60)) })} · {t("four {part} flowers", { part: t(part === "morning" ? "morning" : part === "noon" ? "noon" : "night") })}
            </p>
            <button
              className="btn secondary block"
              onClick={() => {
                const f = randomFlower(part);
                setFlower(f.id);
              }}
            >
              <Flower id={four[1].id} height={20} stemless /> {t("Surprise me")}
            </button>
            <div className="plant-actions">
              <button className="btn block" onClick={() => setStep("mood")}>
                {t("Plant it")}
              </button>
              <button className="linkbtn" onClick={plantRandom}>
                {t("Not now")}
              </button>
            </div>
          </>
        )}

        {step === "mood" && (
          <>
            <p className="hand">{t("after your practice")}</p>
            <h1>{t("How are you blooming?")}</h1>
            <div className="mood-list" role="radiogroup" aria-label={t("Mood")}>
              {MOODS.map((m) => (
                <button key={m.value} className="mood-opt" role="radio" aria-checked={mood === m.value} onClick={() => setMood(m.value)}>
                  <MoodDot color={m.color} size={30} />
                  <span>
                    <b>{t(m.name)}</b>
                    <small>{t(m.note)}</small>
                  </span>
                </button>
              ))}
            </div>
            <p className="hand plant-note">{t("saved to today, never changes your flower")}</p>
            <div className="plant-actions">
              <button className="btn block" onClick={() => setStep("place")}>
                {t("Continue")}
              </button>
              <button
                className="linkbtn"
                onClick={() => {
                  setMood(null);
                  setStep("place");
                }}
              >
                {t("Skip")}
              </button>
            </div>
          </>
        )}

        {(step === "place" || step === "done") && (
          <>
            <h1>{step === "done" ? t("You grew a {flower}.", { flower: name(grown ?? flower).toLowerCase() }) : t("Plant it")}</h1>
            <div
              className="field-touch"
              onPointerDown={(e) => {
                if (step !== "place") return;
                dragging.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                moveTo(e);
              }}
              onPointerMove={(e) => dragging.current && moveTo(e)}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
            >
              <FieldView plantings={week} aspect={1.15} fieldRef={fieldEl} className="plant-field" ghost={{ flower, x: spot.x, y: spot.y, dropping: step === "done" }} />
            </div>
            {step === "place" ? (
              <>
                <p className="hand plant-note">{t("tap a spot, or drag the flower")}</p>
                <div className="plant-actions">
                  <button className="btn block" onClick={() => plant(flower, spot.x, spot.y)}>
                    {t("Plant here")}
                  </button>
                  <button className="linkbtn" onClick={() => {
                      const r = randomSpot();
                      plant(flower, r.x, r.y);
                    }}>
                    {t("Choose later")}
                  </button>
                </div>
              </>
            ) : (
              <p className="hand plant-note">{t("planted today")}</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
