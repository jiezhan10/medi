"use client";

import { useSyncExternalStore } from "react";
import { partOfHour, type Part } from "./flowers";

// The local hour as a hook. It is read synchronously when a screen opens, so switching tabs never shows one
// frame of a default hour (a morning flower, or a blank Home) before the real one. On the server (the exported
// page) there is no hour: `null`. A minute timer keeps a screen that stays open in step with the clock.
function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 60_000);
  return () => window.clearInterval(id);
}
const hourNow = () => new Date().getHours();

/** The local hour, or null while the exported page is rendered on the server. */
export function useHour(): number | null {
  return useSyncExternalStore(subscribe, hourNow, () => null);
}

/** The hour name for words and flowers. Morning until the hour is known (the exported page). */
export function usePart(): Part {
  const h = useHour();
  return partOfHour(h ?? 8);
}
