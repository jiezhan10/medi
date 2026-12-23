import type { CSSProperties } from "react";
import { ART } from "@/lib/flowers";
import { SCENES, type SceneId } from "@/lib/scenes";

// The Fieldnote mark: the hero flower of the scene (sweet pea on honey, poppy on sage, iris at night), the head only, never outlined.
// All scenes are rendered and the one for the current theme is shown by CSS (.fm in globals.css),
// so it follows <html data-theme> without any state.
const ORDER: SceneId[] = ["honey", "sage", "night"];

export default function FlowerMark({ className = "", kind }: { className?: string; kind?: SceneId }) {
  const cls = `fm ${kind ? `fm-only fm-${kind}` : ""} ${className}`.trim();
  const kinds: SceneId[] = kind ? [kind] : ORDER;
  return (
    <span className={cls} aria-hidden>
      {kinds.map((k) => {
        const art = ART[SCENES[k].hero];
        return (
          <svg key={k} className={`fm-${k}`} viewBox="0 0 100 100">
            <use href={`#${art.symbol}`} width={100} height={100} style={art.vars as CSSProperties} />
          </svg>
        );
      })}
    </span>
  );
}
