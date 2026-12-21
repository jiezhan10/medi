"use client";

import { useEffect, useState } from "react";
import Flower from "./Flower";
import { ART, HERO, partOfHour, type FlowerId, type Part } from "@/lib/flowers";
import { useI18n } from "@/lib/i18n";
import { TAGLINE_ZH } from "@/lib/tagline-zh";

// Splash (spec 13): the default flower, the word Fieldnote, a hand note, and a meadow. About one second, once per visit.
// Heights are in design px on a 390 x 844 phone; they scale with the screen width.
const MEADOW: { h: number; x: number; tilt: number; f: Record<Part, FlowerId> }[] = [
  { h: 290, x: 285, tilt: 5, f: { morning: "cornflower", noon: "scabious-n", night: "lavender" } },
  { h: 250, x: 120, tilt: -5, f: { morning: "poppy", noon: "sweetpea", night: "iris" } },
  { h: 200, x: 205, tilt: -2, f: { morning: "anemone", noon: "hollyhock-n", night: "moonlily" } },
  { h: 190, x: 45, tilt: 5, f: { morning: "hollyhock-m", noon: "lily", night: "scabious-e" } },
  { h: 170, x: 345, tilt: 9, f: { morning: "poppy", noon: "sweetpea", night: "iris" } },
];

// Width is 0.62 x height for stemmed flowers, 60/200 for hollyhock and 60/160 for lavender (spec 13).
function widthRatio(id: FlowerId) {
  const s = ART[id].symbol;
  return s === "holly" ? 0.3 : s === "lav" ? 0.375 : 0.62;
}

const KEY = "fieldnote:splash";

export default function Splash() {
  const { t, brand, lang } = useI18n();
  const [phase, setPhase] = useState<"off" | "on" | "out">("off");
  const [part, setPart] = useState<Part>("morning");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
      sessionStorage.setItem(KEY, "1");
    } catch {
      return;
    }
    setPart(partOfHour(new Date().getHours()));
    setPhase("on");
    const a = window.setTimeout(() => setPhase("out"), 1000);
    const b = window.setTimeout(() => setPhase("off"), 1500);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  if (phase === "off") return null;
  return (
    <div className={`splash ${phase === "out" ? "out" : ""}`} data-theme={part} aria-hidden>
      <div className="splash-stage">
        <i className={part === "night" ? "moon-dot" : "sun-dot"} />
        <div className="splash-mark">
          <Flower id={HERO[part]} height={64} stemless />
          <span className="splash-word">{brand}</span>
          {lang === "zh" ? (
            // Chinese: the one line set in Beibei, as outlines (spec 1.2b).
            <svg className="splash-tagline" viewBox={TAGLINE_ZH.viewBox} aria-hidden>
              <path d={TAGLINE_ZH.d} fill="currentColor" />
            </svg>
          ) : (
            <span className="hand">{t("a field of quiet days")}</span>
          )}
        </div>
        {MEADOW.map((m, i) => (
          <span key={i} className="splash-f" style={{ left: `${((m.x - m.h * widthRatio(m.f[part]) / 2) / 390) * 100}cqw`, height: `${(m.h / 390) * 100}cqw`, transform: `rotate(${m.tilt}deg)` }}>
            <Flower id={m.f[part]} height="100%" />
          </span>
        ))}
        <span className="splash-hill" />
      </div>
    </div>
  );
}
