import type { CSSProperties } from "react";
import { ART, HERO } from "@/lib/flowers";

// The Fieldnote mark: the default flower of the hour (poppy, sweet pea, iris), the head only, never outlined.
// All three are rendered and the one for the current theme is shown by CSS (.fm in globals.css),
// so it follows <html data-theme> without any state.
type Kind = "poppy" | "pea" | "iris";
const ID = { poppy: HERO.morning, pea: HERO.noon, iris: HERO.night } as const;

export default function FlowerMark({ className = "", kind }: { className?: string; kind?: Kind }) {
  const cls = `fm ${kind ? `fm-only fm-${kind}` : ""} ${className}`.trim();
  const kinds: Kind[] = kind ? [kind] : ["poppy", "pea", "iris"];
  return (
    <span className={cls} aria-hidden>
      {kinds.map((k) => {
        const art = ART[ID[k]];
        return (
          <svg key={k} className={`fm-${k}`} viewBox="0 0 100 100">
            <use href={`#${art.symbol}`} width={100} height={100} style={art.vars as CSSProperties} />
          </svg>
        );
      })}
    </span>
  );
}
