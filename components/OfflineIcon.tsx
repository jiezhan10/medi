"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import Icon from "./Icon";

// Must match MEDIA_CACHE in public/sw.js, which serves these files (with range requests) when offline.
const MEDIA_CACHE = "nasma-media-v1";

type State = "unknown" | "idle" | "saving" | "saved" | "error";

/**
 * The offline icon at the top right of a program screen (K18.1, animation spec 8a.4): not saved, saving, saved.
 * A saved file belongs to one combination of length + voice + music, so a change of any of them gives the icon back as "not saved".
 * Offline saving needs the service worker and the Cache API (public/sw.js). Where they are missing the icon is not shown.
 */
export default function OfflineIcon({ urls }: { urls: string[] }) {
  const { t } = useI18n();
  const [state, setState] = useState<State>("unknown");
  const [flash, setFlash] = useState(false);
  const key = urls.join("|");
  const keyRef = useRef(key);
  keyRef.current = key;

  useEffect(() => {
    let alive = true;
    if (!("caches" in window)) {
      setState("unknown");
      return;
    }
    (async () => {
      try {
        const c = await caches.open(MEDIA_CACHE);
        const hits = await Promise.all(urls.map((u) => c.match(u)));
        if (alive) setState(hits.every(Boolean) ? "saved" : "idle");
      } catch {
        if (alive) setState("idle");
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (state === "unknown") return null;

  async function save() {
    if (state === "saving" || state === "saved") return;
    const mine = keyRef.current;
    setState("saving");
    try {
      const c = await caches.open(MEDIA_CACHE);
      for (const u of urls) {
        if (await c.match(u)) continue;
        const res = await fetch(u, { cache: "no-store" });
        if (!res.ok) throw new Error(String(res.status));
        await c.put(u, res);
      }
      if (keyRef.current === mine) {
        setState("saved");
        setFlash(true);
        window.setTimeout(() => setFlash(false), 600);
      }
    } catch {
      if (keyRef.current === mine) setState("error");
    }
  }

  const name = state === "saved" ? t("Saved") : state === "saving" ? t("Saving") : t("Save for offline");
  return (
    <button className={`pbar-btn offline ${state}`} onClick={save} aria-label={name} title={name} aria-live="polite" aria-busy={state === "saving"}>
      {state === "saving" ? (
        // The ring turns while it saves (stroke-dasharray 56, 1.2 s linear): the only linear motion, a progress cue.
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle className="ring" cx="12" cy="12" r="9" />
          <path d="M12 7.5v8M8.8 12.8l3.2 3.2 3.2-3.2" />
        </svg>
      ) : state === "saved" ? (
        <Icon name="download-done" size={24} className={flash ? "pop" : ""} />
      ) : (
        <Icon name="download" size={24} />
      )}
    </button>
  );
}
