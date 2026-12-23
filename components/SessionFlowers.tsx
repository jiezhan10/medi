"use client";

import type { CSSProperties } from "react";
import { ART, type FlowerId, type Part } from "@/lib/flowers";
import { sceneOfPart } from "@/lib/scenes";

// The three session flowers, drawn for the breath and meditation screens (spec parts 3 and 4).
// "poppy" and "iris" are centred heads; "sweetpea" is a stemmed hero (120 x 190, ratio 1 : 1.58).

export type SessionKind = "poppy" | "sweetpea" | "iris";

/** The session flower of a part: the hero flower of its scene (sweet pea, poppy or iris). */
export function sessionKind(part: Part): SessionKind {
  return sceneOfPart(part).hero as SessionKind;
}

const v = (id: FlowerId) => ART[id].vars as CSSProperties;

/** Breath flower. Animated from outside (scale on the wrapper). Sizes: poppy 300, iris 290, sweet pea 240 x 380. */
export function BreathFlower({ kind }: { kind: SessionKind }) {
  if (kind === "sweetpea") return <SweetPea width={240} />;
  const size = kind === "poppy" ? 300 : 290;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden style={{ display: "block" }}>
      <use href={`#${ART[kind].symbol}`} width={100} height={100} style={v(kind)} />
    </svg>
  );
}

function SweetPea({ width, bloom = 1 }: { width: number; bloom?: number }) {
  const s = bloom;
  return (
    <svg width={width} height={width * (190 / 120)} viewBox="0 0 120 190" aria-hidden style={{ display: "block", overflow: "visible" }}>
      <path d="M60 188 L60 90" stroke={ART.sweetpea.stem} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M60 150 C 44 148, 32 138, 30 124 C 46 126, 58 134, 60 150 Z" fill={ART.sweetpea.stem} />
      <g transform={`translate(60 92) scale(${s}) translate(-60 -92)`}>
        <use href="#sweet" x={6} y={-4} width={108} height={108} style={v("sweetpea")} />
      </g>
    </svg>
  );
}

/**
 * Meditation flower. `o` (openness, 0 to 1) is set by the five stages and tweened by the caller.
 * Poppy 210, iris 210, sweet pea 150 x 238. The flower never loops; it only opens.
 */
export function OpeningFlower({ kind, o }: { kind: SessionKind; o: number }) {
  if (kind === "sweetpea") return <SweetPea width={150} bloom={0.55 + 0.45 * o} />;
  if (kind === "iris") {
    const s = 0.5 + 0.5 * o;
    return (
      <svg width={210} height={210} viewBox="0 0 100 100" aria-hidden style={{ display: "block" }}>
        <g transform={`translate(50 54) scale(${s}) translate(-50 -54)`}>
          <use href="#iris" width={100} height={100} style={v("iris")} />
        </g>
      </svg>
    );
  }
  // Poppy: five petals drawn around the centre; they spread and widen as it opens.
  const d = 23 * (0.26 + 0.74 * o);
  const rx = 13 + 10 * o;
  const t = Math.max(0, (o - 0.5) * 2);
  const p = ART.poppy.vars;
  return (
    <svg width={210} height={210} viewBox="0 0 100 100" aria-hidden style={{ display: "block" }}>
      <g filter="url(#wobble)">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx={50} cy={50 - d} rx={rx} ry={26} fill={p["--p"]} transform={`rotate(${a} 50 50)`} />
        ))}
        {t > 0 && (
          <>
            <circle cx="50" cy="50" r={13 * t} fill={p["--c"]} />
            <circle cx="50" cy="50" r={5 * t} fill={p["--p"]} />
          </>
        )}
      </g>
    </svg>
  );
}
