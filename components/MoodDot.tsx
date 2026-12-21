import type { CSSProperties } from "react";

// A mood is shown as an anemone head in the mood colour.
export default function MoodDot({ color, size = 28 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="mood-dot">
      <use href="#anem" width={100} height={100} style={{ "--p": color, "--c": "#2B3224" } as CSSProperties} />
    </svg>
  );
}
