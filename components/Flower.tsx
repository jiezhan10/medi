import type { CSSProperties } from "react";
import { ART, type FlowerId } from "@/lib/flowers";

// Painted, not drawn: flat fill, no outline, a slightly wobbled edge (the static wobble filter), one small
// contrasting colour for the centre. The shapes are the <symbol>s placed by FlowerDefs.
//
// Stemmed flower: a 100 x 160 canvas. Head 84 x 84 at (8, 2). Stem and one leaf from the spec.
// Lavender (60 x 160) and hollyhock (60 x 200) carry their own stem. `stemless` draws the head only.

const STEM = "M50 158 C 48 130, 52 100, 50 62";
const LEAF = "M50 128 C 36 126, 26 116, 24 104 C 38 106, 48 114, 50 128 Z";

export default function Flower({
  id,
  width,
  height,
  stemless = false,
  className = "",
  style,
}: {
  id: FlowerId;
  /** px, or "fill" for 100% of the parent */
  width?: number | "fill";
  /** CSS length (number = px) */
  height?: number | string;
  stemless?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const art = ART[id];
  const vars = art.vars as CSSProperties;
  const tall = art.symbol === "lav" || art.symbol === "holly";
  const vb = tall ? (art.symbol === "lav" ? "0 0 60 160" : "0 0 60 200") : stemless ? "0 0 100 100" : "0 0 100 160";
  const size: CSSProperties = { display: "block", ...(height !== undefined ? { height } : {}), ...(width === "fill" ? { width: "100%", height: height ?? "auto" } : typeof width === "number" ? { width } : {}) };
  if (tall && stemless) {
    // A head-only version of a tall flower: show its blooms only.
    const top = art.symbol === "lav" ? "0 0 60 70" : "0 0 60 80";
    return (
      <svg className={`flower ${className}`} viewBox={top} style={{ ...size, ...style }} aria-hidden>
        <use href={`#${art.symbol}`} width={60} height={art.symbol === "lav" ? 160 : 200} style={vars} />
      </svg>
    );
  }
  return (
    <svg className={`flower ${className}`} viewBox={vb} style={{ ...size, ...style }} aria-hidden>
      {tall ? (
        <use href={`#${art.symbol}`} width={60} height={art.symbol === "lav" ? 160 : 200} style={vars} />
      ) : stemless ? (
        <use href={`#${art.symbol}`} width={100} height={100} style={vars} />
      ) : (
        <>
          <path d={STEM} stroke={art.stem} strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d={LEAF} fill={art.stem} />
          <use href={`#${art.symbol}`} x={8} y={2} width={84} height={84} style={vars} />
        </>
      )}
    </svg>
  );
}
