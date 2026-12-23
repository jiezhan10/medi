"use client";

import Flower from "./Flower";
import { flowerById, type FlowerId } from "@/lib/flowers";
import { useI18n } from "@/lib/i18n";
import type { Planting } from "@/lib/store";

export const X_MIN = 0.08;
export const X_MAX = 0.92;
export const Y_MIN = 0.45; // flowers are tall: keep the head inside the field
export const Y_MAX = 0.95;

export function randomSpot() {
  return { x: X_MIN + Math.random() * (X_MAX - X_MIN), y: Y_MIN + Math.random() * (Y_MAX - Y_MIN) };
}

export function clampSpot(x: number, y: number) {
  return { x: Math.min(X_MAX, Math.max(X_MIN, x)), y: Math.min(Y_MAX, Math.max(Y_MIN, y)) };
}

/**
 * The field: a quiet picture of the practice. Flowers stand where they were planted, front to back by
 * how low they are. `size` is the flower width as a share of the field width.
 */
export default function FieldView({
  plantings,
  scale = 1,
  aspect = 1.25,
  onSelect,
  ghost,
  fieldRef,
  className = "",
  children,
}: {
  plantings: Planting[];
  /** extra size factor (the all-time meadow is drawn smaller) */
  scale?: number;
  /** field height / field width */
  aspect?: number;
  onSelect?: (p: Planting) => void;
  ghost?: { flower: FlowerId; x: number; y: number; dropping?: boolean } | null;
  fieldRef?: React.Ref<HTMLDivElement>;
  className?: string;
  children?: React.ReactNode;
}) {
  const { t } = useI18n();
  // Flower height follows depth: lower flowers are bigger. For 14 or more flowers, multiply by 0.72.
  const crowd = plantings.length >= 14 ? 0.72 : 1;
  const hOf = (y: number) => `${(0.28 + 0.36 * y) * 0.42 * aspect * 100 * crowd * scale}cqw`;
  const ghostH = ghost ? hOf(ghost.y) : "0";
  return (
    <div ref={fieldRef} className={`field ${className}`}>
      {plantings.map((p) => {
        const inner = <Flower id={p.flower as FlowerId} height={hOf(p.y)} />;
        const style = { left: `${p.x * 100}%`, top: `${p.y * 100}%`, zIndex: Math.round(p.y * 1000) };
        return onSelect ? (
          <button key={p.id} className="field-flower" style={style} onClick={() => onSelect(p)} aria-label={t(flowerById(p.flower).name)}>
            {inner}
          </button>
        ) : (
          <span key={p.id} className="field-flower" style={style}>
            {inner}
          </span>
        );
      })}
      {ghost && (
        <>
          <span className="field-ring" style={{ left: `${ghost.x * 100}%`, top: `${ghost.y * 100}%`, width: `${(0.28 + 0.36 * ghost.y) * 0.42 * aspect * 100 * 0.62 * crowd * scale * 1.2}cqw`, zIndex: 2000 }} aria-hidden />
          <span
            className={`field-flower ghost ${ghost.dropping ? "drop" : ""}`}
            style={{ left: `${ghost.x * 100}%`, top: `${ghost.y * 100}%`, zIndex: 2001 }}
            aria-hidden
          >
            <Flower id={ghost.flower} height={ghostH} />
          </span>
          {ghost.dropping && <span className="field-ripple" style={{ left: `${ghost.x * 100}%`, top: `${ghost.y * 100}%`, zIndex: 1999 }} aria-hidden />}
        </>
      )}
      {children}
    </div>
  );
}
