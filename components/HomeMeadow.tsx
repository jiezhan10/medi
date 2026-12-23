import type { CSSProperties } from "react";
import { LAVENDER_SLOT, LOOKS, SLOTS, STARS, SUNS, type Paint, type Symbol9 } from "@/lib/home-scene";
import type { SceneId } from "@/lib/scenes";

// Home backdrop (design system K4 and section 12): the sun or the moon with stars, the six swaying flowers
// and the hill. Everything is positioned in px of the 390 x 844 design and scaled with the screen width
// by `--u` (set in app/home.css). Decoration only, so it is hidden from screen readers.

const STEM = "M50 158 C 48 130, 52 100, 50 62";
const LEAF = "M50 128 C 36 126, 26 116, 24 104 C 38 106, 48 114, 50 128 Z";

function vars(p: Paint, stem?: string): CSSProperties {
  const v: Record<string, string> = { "--p": p.p };
  if (p.p2) v["--p2"] = p.p2;
  if (p.c) v["--c"] = p.c;
  const s = p.s ?? stem;
  if (s) v["--s"] = s;
  return v as CSSProperties;
}

/** One stemmed flower. Overflow is visible on the svg (and on every symbol) so wide heads are never cut flat. */
function Stemmed({ symbol, paint, stem }: { symbol: Symbol9; paint: Paint; stem: string }) {
  if (symbol === "holly" || symbol === "lav") {
    const h = symbol === "lav" ? 160 : 200;
    return (
      <svg viewBox={`0 0 60 ${h}`} style={{ overflow: "visible" }} aria-hidden>
        <use href={`#${symbol}`} width={60} height={h} style={vars(paint, stem)} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 160" style={{ overflow: "visible" }} aria-hidden>
      <path d={STEM} stroke={stem} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d={LEAF} fill={stem} />
      <use href={`#${symbol}`} x={8} y={2} width={84} height={84} style={vars(paint)} />
    </svg>
  );
}

const px = (n: number) => `calc(var(--u) * ${n})`;

export default function HomeMeadow({ look }: { look: SceneId }) {
  const data = LOOKS[look];
  const sun = SUNS[look];
  return (
    <div className="home-bg" aria-hidden>
      {sun && (
        <>
          <i className="home-sun halo" style={{ left: px(sun.halo[0]), top: px(sun.halo[1]), width: px(sun.halo[2]), height: px(sun.halo[2]), background: sun.color }} />
          <i className="home-sun" style={{ left: px(sun.disc[0]), top: px(sun.disc[1]), width: px(sun.disc[2]), height: px(sun.disc[2]), background: sun.color }} />
        </>
      )}
      {look === "night" && (
        <>
          {STARS.map(([x, y, d, o], i) => (
            <i key={i} className="home-star" style={{ left: px(x - d / 2), top: px(y - d / 2), width: px(d), height: px(d), opacity: o }} />
          ))}
          {/* Crescent: a 100 x 100 canvas, a circle with a circle cut out of it. No glow. */}
          <svg className="home-moon" viewBox="0 0 100 100" style={{ left: px(272), top: px(147), width: px(94), height: px(94) }}>
            <defs>
              <mask id="home-moon-mask">
                <rect width="100" height="100" fill="#fff" />
                <circle cx="64" cy="38" r="34" fill="#000" />
              </mask>
            </defs>
            <circle cx="46" cy="52" r="40" fill="#F5F2EA" mask="url(#home-moon-mask)" />
          </svg>
        </>
      )}
      {SLOTS.map((s, i) => {
        const f = data.flowers[i];
        const lav = f.symbol === "lav";
        const left = lav ? LAVENDER_SLOT.left : s.left;
        const w = lav ? LAVENDER_SLOT.w : s.w;
        const style = {
          left: px(left), top: px(s.top), width: px(w), height: px(s.h),
          "--r": `${s.rot}deg`, "--f": s.mirror ? -1 : 1, "--sa": `${s.sway}deg`, "--sd": `${s.lean}s`, "--sl": `${s.delay}s`,
        } as CSSProperties;
        return (
          <span key={i} className="home-flower" style={style}>
            <Stemmed symbol={f.symbol} paint={f.paint} stem={data.stem} />
          </span>
        );
      })}
      <i className="home-hill" />
    </div>
  );
}
