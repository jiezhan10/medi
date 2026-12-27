"use client";

import Link from "next/link";
import { useState } from "react";
import MoodDot from "@/components/MoodDot";
import LangSwitcher from "@/components/LangSwitcher";
import Icon from "@/components/Icon";
import Sheet from "@/components/Sheet";
import { moodDef } from "@/lib/flowers";
import { clearAll, dayKey, updateSettings, useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { REQUIRE_LOGIN } from "@/lib/brand";

// You (board G15, proposal B): title, one quiet mood line, Your practice, Sound and haptics, Language, Privacy at the bottom.
export default function YouPage() {
  const { t, locale } = useI18n();
  const { moods, settings, sessions, plantings } = useStore();
  const [confirm, setConfirm] = useState(false);
  const day = (iso: string) => new Date(iso).toLocaleDateString(locale, { month: "short", day: "numeric" });

  // The mood of the last session only. Read only, no history. Hidden when no mood was ever picked.
  const last = moods[0];
  const lastDef = last ? moodDef(last.mood) : null;
  const isToday = last ? dayKey(new Date(last.at)) === dayKey(new Date()) : false;

  return (
    <div className="you">
      <h1>{t("You")}</h1>

      {last && lastDef && (
        <p className="you-mood">
          <MoodDot color={lastDef.color} size={20} />
          <span>
            {t(isToday ? "Today felt" : "Last felt")} <b>{t(lastDef.name)}</b> · {day(last.at)}
          </span>
        </p>
      )}

      <h2>{t("Your practice")}</h2>
      <Link href="/progress/" className="you-card you-progress">
        <span>
          <b>{t("Progress")}</b>
          <small>{t("Minutes, weekly chart and history")}</small>
        </span>
        <Icon name="chevron-right" size={20} />
      </Link>

      <h2>{t("Sound and haptics")}</h2>
      <div className="you-card">
        <div className="toggle-row">
          <span>{t("Guide sound")}</span>
          <button className="switch" role="switch" aria-checked={settings.sound} aria-label={t("Guide sound")} onClick={() => updateSettings({ sound: !settings.sound })} />
        </div>
        <div className="toggle-row">
          <span>
            {t("Vibration")}
            <br />
            <span className="small muted">{t("Android only")}</span>
          </span>
          <button className="switch" role="switch" aria-checked={settings.haptics} aria-label={t("Vibration")} onClick={() => updateSettings({ haptics: !settings.haptics })} />
        </div>
      </div>

      <h2>{t("Language")}</h2>
      <LangSwitcher />

      {REQUIRE_LOGIN && (
        <>
          <h2>{t("Account and privacy")}</h2>
          <Link href="/account/" className="row-link">
            <span><b>{t("My account")}</b></span>
            <Icon name="chevron-right" size={20} />
          </Link>
        </>
      )}

      <div className="you-privacy">
        <p>{t("Your field and mood are saved to your account.")}</p>
        {sessions.length + moods.length + plantings.length > 0 && (
          <button className="you-delete" onClick={() => setConfirm(true)}>
            {/* The icon set has no bin, so the board's small line bin is drawn here. */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
            </svg>
            {t("Delete all my history")}
          </button>
        )}
      </div>

      <Sheet open={confirm} onClose={() => setConfirm(false)} title={t("Delete history")}>
        <p className="you-confirm-text">{t("Delete all flowers and moods, on this device and in your account? This can't be undone.")}</p>
        <div className="you-confirm-actions">
          {/* Cancel comes first, so it is the focused, default action. */}
          <button className="btn block" onClick={() => setConfirm(false)}>{t("Cancel")}</button>
          <button
            className="btn secondary block"
            onClick={() => {
              clearAll();
              setConfirm(false);
            }}
          >
            {t("Delete")}
          </button>
        </div>
      </Sheet>
    </div>
  );
}
