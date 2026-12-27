"use client";

import Link from "next/link";
import { clearAll, lastDays, stats, useStore } from "@/lib/store";
import { report } from "@/lib/report";
import { useI18n } from "@/lib/i18n";
import { REQUIRE_LOGIN } from "@/lib/brand";
import MoodDot from "@/components/MoodDot";
import { moodDef } from "@/lib/flowers";

// Session titles are stored in English. Translate the known shapes when showing them.
function historyTitle(title: string, t: (k: string, v?: Record<string, string | number>) => string): string {
  let m = title.match(/^Timer (\d+) min$/);
  if (m) return `${t("Silent timer")} · ${t("{n} min", { n: m[1] })}`;
  m = title.match(/^(Breathing|Sleep): (.+)$/);
  if (m) return `${t(m[1])}: ${t(m[2])}`;
  m = title.match(/^(.+) · (\d+) min$/);
  if (m) return `${t(m[1])} · ${t("{n} min", { n: m[2] })}`;
  return t(title);
}

export default function ProgressPage() {
  const { t, locale } = useI18n();
  const state = useStore();
  const s = stats(state);
  const days = lastDays(state, 7, locale);
  const max = Math.max(10, ...days.map((d) => d.minutes));
  const r = report(state);

  const KIND_LABEL = { breathe: t("Breathing"), meditate: t("Meditation"), sleep: t("Sleep") } as const;
  const PART_LABEL = { morning: t("in the morning"), afternoon: t("around midday"), evening: t("in the evening"), night: t("at night") } as const;

  function when(iso: string) {
    return new Date(iso).toLocaleString(locale, { weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  const kindTotal = r.byKind.breathe + r.byKind.meditate + r.byKind.sleep;
  const delta = r.week - r.prevWeek;
  const heatMax = Math.max(5, ...r.heat.map((h) => h.minutes));

  const insights: string[] = [];
  if (r.week > 0 && r.prevWeek > 0) {
    insights.push(delta >= 0 ? t("This week you practiced {n} minutes more than last week.", { n: delta }) : t("This week you practiced {n} minutes less than last week. You can start with one minute.", { n: -delta }));
  }
  if (r.bestPart) insights.push(t("Most of your practice is {part}.", { part: PART_LABEL[r.bestPart] }));
  if (r.activeDays30 > 0) insights.push(t("You practiced on {n} of the last 30 days.", { n: r.activeDays30 }));
  if (r.moodNow !== null && r.moodPrev !== null) {
    const d = r.moodNow - r.moodPrev;
    if (d > 0.3) insights.push(t("Your mood improved compared to last week."));
    else if (d < -0.3) insights.push(t("Your mood dipped a little compared to last week. A short, gentle practice can help."));
  }

  return (
    <>
      <Link href="/you/" className="back-link">{"←"} {t("You")}</Link>
      <h1>{t("Progress")}</h1>
      <p className="lead">{t("Your personal report, synced across devices.")}</p>

      <div className="stat-row">
        <div className="stat">
          <b>{r.activeDays30}</b>
          <span>{t("Active days")}</span>
        </div>
        <div className="stat">
          <b>{s.sessionsCount}</b>
          <span>{t("sessions")}</span>
        </div>
        <div className="stat">
          <b>{s.totalMinutes}</b>
          <span>{t("minutes")}</span>
        </div>
      </div>

      <h2>{t("This week")}</h2>
      <div className="card">
        <div className="bars" role="img" aria-label={t("minutes of practice in the last 7 days")}>
          {days.map((d) => (
            <div className="bar" key={d.key} title={t("{n} min", { n: d.minutes })}>
              <span>{d.minutes || ""}</span>
              <i className={d.minutes ? "" : "empty"} style={{ height: `${(d.minutes / max) * 100}%` }} />
              <span>{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      <h2>{t("Monthly report")}</h2>
      <div className="card report">
        <div className="report-top">
          <div>
            <b>{r.month}</b>
            <span>{t("minutes in 30 days")}</span>
          </div>
          <div>
            <b>{r.activeDays30}</b>
            <span>{t("Active days")}</span>
          </div>
          <div>
            <b>{s.todayMinutes}</b>
            <span>{t("minutes today")}</span>
          </div>
        </div>

        {kindTotal > 0 && (
          <div className="kind-split" aria-label={t("Split by practice type")}>
            {(["meditate", "breathe", "sleep"] as const).map((k) =>
              r.byKind[k] > 0 ? (
                <div key={k} className={`ks ks-${k}`} style={{ flexGrow: r.byKind[k] }}>
                  <b>{KIND_LABEL[k]}</b>
                  <span>{t("{n} min", { n: r.byKind[k] })}</span>
                </div>
              ) : null,
            )}
          </div>
        )}

        <div className="heat" role="img" aria-label={t("Activity in the last 35 days")}>
          {r.heat.map((h) => (
            <i
              key={h.key}
              title={`${h.key}: ${t("{n} min", { n: h.minutes })}`}
              style={{ opacity: h.minutes ? 0.25 + 0.75 * Math.min(1, h.minutes / heatMax) : 1 }}
              className={h.minutes ? "on" : ""}
            />
          ))}
        </div>

        {insights.length > 0 ? (
          <ul className="insights">
            {insights.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        ) : (
          <p className="muted small" style={{ margin: "12px 0 0" }}>{t("After a few days of practice, personal insights will appear here.")}</p>
        )}
      </div>

      {state.moods.length > 0 && (
        <>
          <h2>{t("Latest mood")}</h2>
          <div className="card mood-strip">
            {state.moods
              .slice(0, 10)
              .reverse()
              .map((m) => (
                <span key={m.id} title={`${t(moodDef(m.mood).name)} · ${when(m.at)}`}>
                  <MoodDot color={moodDef(m.mood).color} size={28} />
                </span>
              ))}
          </div>
        </>
      )}

      {REQUIRE_LOGIN && (
        <p style={{ marginTop: 22 }}>
          <Link className="btn secondary block" href="/community/">{t("Challenges and community")}</Link>
        </p>
      )}

      <h2>{t("History")}</h2>
      {state.sessions.length === 0 ? (
        <p className="muted">{t("No sessions yet. You can start with one minute of breathing.")}</p>
      ) : (
        <ul className="history">
          {state.sessions.slice(0, 30).map((x) => (
            <li key={x.id}>
              <span>
                {historyTitle(x.title, t)}
                <br />
                <span className="small muted">
                  {KIND_LABEL[x.kind]} · {when(x.endedAt)}
                </span>
              </span>
              <b>{t("{n} min", { n: Math.max(1, Math.round(x.seconds / 60)) })}</b>
            </li>
          ))}
        </ul>
      )}

      {state.sessions.length + state.moods.length > 0 && (
        <p style={{ marginTop: 28 }}>
          <button
            className="btn secondary block"
            onClick={() => {
              if (window.confirm(t("Delete all history, on this device and in your account?"))) clearAll();
            }}
          >
            {t("Delete all my history")}
          </button>
        </p>
      )}
    </>
  );
}
