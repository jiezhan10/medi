import type { CSSProperties } from "react";
import { headVars, HEAD_SYMBOL, type HeadId } from "@/lib/heads";
import type { Part } from "@/lib/flowers";

/** A flower head icon (K22): only the head, drawn from the shared symbols. 44 px in rows, 150 px on a program screen. */
export default function FlowerHead({ head, part, size = 44, className = "" }: { head: HeadId; part: Part; size?: number; className?: string }) {
  const { id, vars } = headVars(part, head);
  return (
    <svg className={`flower-head ${className}`} viewBox="0 0 100 100" width={size} height={size} aria-hidden style={{ flex: "none" }}>
      <use href={`#${HEAD_SYMBOL[id]}`} width={100} height={100} style={vars as CSSProperties} />
    </svg>
  );
}
