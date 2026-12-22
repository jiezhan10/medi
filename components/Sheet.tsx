"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * One shared sheet (drawer) for Voice and music and the Sleep timer (design system K19, animation spec 8a.2).
 * Closes with Esc, a tap on the dim area, a swipe down and the phone back button (a history entry is pushed
 * when the sheet opens, so back closes the sheet and does not leave the screen).
 */
export default function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  const titleId = useId();
  const [mounted, setMounted] = useState(false); // in the DOM
  const [shown, setShown] = useState(false); // slid in
  const [drag, setDrag] = useState<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pushed = useRef(false);
  const startY = useRef(0);
  const startT = useRef(0);
  const [host, setHost] = useState<Element | null>(null);

  useEffect(() => setHost(document.body), []);

  // Open and close: mount first, then slide in on the next frame; slide out, then unmount.
  useEffect(() => {
    if (open) {
      opener.current = document.activeElement as HTMLElement | null;
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const id = window.setTimeout(() => {
      setMounted(false);
      setDrag(null);
      opener.current?.focus?.();
    }, 220);
    return () => window.clearTimeout(id);
  }, [open]);

  // The phone back button closes the sheet: push an entry on open, close on popstate.
  useEffect(() => {
    if (!open) return;
    window.history.pushState({ ...(window.history.state ?? {}), sheet: true }, "");
    pushed.current = true;
    const onPop = () => {
      pushed.current = false;
      onClose();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      // Closed some other way (Done, Esc, dim area, swipe): take our entry off again.
      if (pushed.current) {
        pushed.current = false;
        window.history.back();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Focus moves in, Tab stays inside, Esc closes, the page behind does not scroll.
  useEffect(() => {
    if (!mounted) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const el = panel.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>('button, [href], input, [tabindex]:not([tabindex="-1"])') ?? []).filter((n) => !n.hasAttribute("disabled"));
    window.setTimeout(() => (focusables()[0] ?? el)?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        const f = focusables();
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  // Swipe down from the handle area: the sheet follows the finger; past 30 % of its height, or a quick flick, closes it.
  const onDown = useCallback((e: React.PointerEvent) => {
    startY.current = e.clientY;
    startT.current = performance.now();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setDrag(0);
  }, []);
  const onMove = (e: React.PointerEvent) => {
    if (drag === null) return;
    setDrag(Math.max(0, e.clientY - startY.current));
  };
  const onUp = (e: React.PointerEvent) => {
    if (drag === null) return;
    const h = panel.current?.offsetHeight ?? 400;
    const dy = Math.max(0, e.clientY - startY.current);
    const v = dy / Math.max(1, performance.now() - startT.current); // px per ms
    if (dy > h * 0.3 || (dy > 24 && v > 0.6)) {
      setDrag(null);
      onClose();
    } else setDrag(null);
  };

  if (!mounted || !host) return null;
  return createPortal(
    <div className={`sheet-root ${shown ? "in" : ""}`} data-theme={document.documentElement.getAttribute("data-theme") ?? undefined}>
      <div className="sheet-dim" onClick={onClose} />
      <div
        ref={panel}
        className={`sheet-panel ${drag !== null && drag > 0 ? "dragging" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        style={drag ? { transform: `translateY(${drag}px)` } : undefined}
      >
        <div className="sheet-grab" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => setDrag(null)}>
          <i />
        </div>
        <h2 id={titleId} className="sheet-title">
          {title}
        </h2>
        {children}
      </div>
    </div>,
    host,
  );
}
