import type { IconName } from "@/lib/icon-symbols";

/**
 * A line icon from the design system sprite (T5). 24 by default, 20 in rows and for Close, 28 for Pause and Play.
 * Colour is currentColor. Decorative by default (hidden from screen readers); pass `label` when the icon stands alone.
 */
export default function Icon({ name, size = 24, label, className }: { name: IconName; size?: number; label?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <use href={`#icon-${name}`} />
    </svg>
  );
}
