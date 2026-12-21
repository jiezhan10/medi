"use client";

import Link from "next/link";
import MoodDot from "@/components/MoodDot";
import LangSwitcher from "@/components/LangSwitcher";
import Icon from "@/components/Icon";
import { moodDef } from "@/lib/flowers";
import { clearAll, updateSettings, useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { REQUIRE_LOGIN } from "@/lib/brand";

export default function YouPage() {
  const { t, locale } = useI18n();
  const { moods, settings, sessions, plantings } = useStore();
  const day = (iso: string) => new Date(iso).toLocaleDateString(locale, { month: "short", day: "numeric" });
  return (
    <>
      <h1>{t("You")}</h1>

      <h2>{t("Mood record")}</h2>
      <p className="small muted" style={{ marginTop: 0 }}>{t("Read only. It was how the day felt.")}</p>
      {moods.length === 0 ? (
        <p className="muted">{t("Nothing here yet. After a session you can say how you feel.")}</p>
      ) : (
        <ul className="row-list mood-record">
          {moods.slice(0, 14).map((m) => (
            <li key={m.id} className="row-link static">
              <MoodDot color={moodDef(m.mood).color} size={26} />
              <span><b>{t(moodDef(m.mood).name)}</b><small>{day(m.at)}</small></span>
            </li>
          ))}
        </ul>
      )}

      <h2>{t("Sound and haptics")}</h2>
      <div className="card">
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

      <h2>{t("Your practice")}</h2>
      <Link href="/progress/" className="row-link">
        <span><b>{t("Progress")}</b><small>{t("Minutes, weekly chart and history")}</small></span>
        <Icon name="chevron-right" size={20} />
      </Link>

      {REQUIRE_LOGIN && (
        <>
          <h2>{t("Account and privacy")}</h2>
          <Link href="/account/" className="row-link">
            <span><b>{t("My account")}</b></span>
            <Icon name="chevron-right" size={20} />
          </Link>
        </>
      )}

      <h2>{t("Privacy")}</h2>
      <p className="small muted" style={{ marginTop: 0 }}>{t("Your field and mood stay on this device.")}</p>
      {sessions.length + moods.length + plantings.length > 0 && (
        <button
          className="btn secondary block"
          onClick={() => {
            if (window.confirm(t("Delete all history from this device?"))) clearAll();
          }}
        >
          {t("Delete history from this device")}
        </button>
      )}
    </>
  );
}
