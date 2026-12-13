"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { addMood, dayKey, stats, useStore, type MoodRecord } from "@/lib/store";
import { greeting } from "@/lib/content";
import { asset, topic as findTopic, TOPICS, type TopicId } from "@/lib/guided";
import { useI18n } from "@/lib/i18n";

const MOODS: { value: MoodRecord["mood"]; face: string; label: string }[] = [
  { value: 1, face: "😣", label: "Hard" },
  { value: 2, face: "😕", label: "Not great" },
  { value: 3, face: "😐", label: "Okay" },
  { value: 4, face: "🙂", label: "Good" },
  { value: 5, face: "😌", label: "Calm" },
];
// The English text below is the translation key, see lib/dict-zh.ts.

/** What to suggest right now: morning focus, daytime calm, evening body scan, night sleep. */
function suggestion(hour: number, mood?: number): { topic: TopicId; minutes: number; why: string } {
  if (hour >= 21 || hour < 5) return { topic: "sleep", minutes: 15, why: "Ahead of sleep" };
  if (mood !== undefined && mood <= 2) return { topic: "calm", minutes: 10, why: "For a moment of relief" };
  if (hour < 11) return { topic: "manifest", minutes: 10, why: "To prepare your mind for the day" };
  if (hour >= 17) return { topic: "body", minutes: 15, why: "To let the day go" };
  return { topic: "calm", minutes: 5, why: "A short break in the middle of the day" };
}

const PICKS: { topic: TopicId; minutes: number; label: string }[] = [
  { topic: "manifest", minutes: 5, label: "Morning priming" },
  { topic: "calm", minutes: 5, label: "Breathing break" },
  { topic: "focus", minutes: 5, label: "Clear morning" },
  { topic: "body", minutes: 10, label: "Short scan" },
  { topic: "sleep", minutes: 20, label: "A long, calm night" },
  { topic: "calm", minutes: 15, label: "Deep stress release" },
  { topic: "focus", minutes: 15, label: "Intention for the day" },
];

export default function Home() {
  const { t, brand } = useI18n();
  const state = useStore();
  const s = stats(state);
  // The hour is only known in the browser; render the day version until then.
  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => setHour(new Date().getHours()), []);

  const todayMood = state.moods.find((m) => dayKey(new Date(m.at)) === dayKey(new Date()));
  const night = hour !== null && (hour >= 19 || hour < 5);
  const sug = suggestion(hour ?? 12, todayMood?.mood);
  const last = state.lastGuided && findTopic(state.lastGuided.topic) ? state.lastGuided : null;
  const sugTopic = findTopic(sug.topic)!;

  return (
    <div className="home">
      <section className="hero-full">
        <img className="bg" src={asset(night ? "img/hero-night.webp" : "img/hero-day.webp")} alt="" fetchPriority="high" />
        <div className="hero-copy">
          <h1 className="greet">{hour === null ? t("Hello") : t(greeting(hour))}</h1>
          <p className="tagline">{t("A moment of calm, in any language. Breathing, guided meditation and better sleep, in a few minutes a day.")}</p>

          <Link href={`/meditate/${sug.topic}/?min=${sug.minutes}`} className="today-card">
            <img src={asset(sugTopic.image)} alt="" />
            <div className="t-body">
              <small>{t("Recommended now")} · {t(sug.why)}</small>
              <b>{t(sugTopic.title)}</b>
              <small>{t("{n} minutes · guided meditation", { n: sug.minutes })}</small>
            </div>
            <span className="play-dot" aria-hidden>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      <div className="home-inner">
        {last && (last.topic !== sug.topic || last.minutes !== sug.minutes) && (
          <p className="small muted" style={{ margin: "14px 0 0" }}>
            {t("Last time:")}{" "}
            <Link href={`/meditate/${last.topic}/?min=${last.minutes}`}>
              {t(findTopic(last.topic)!.title)}, {t("{n} minutes", { n: last.minutes })}
            </Link>
          </p>
        )}

        <div className="section-head">
          <h2>{t("A quick moment")}</h2>
        </div>
        <div className="quick-row">
          <Link href="/breathe/" className="quick">
            <img src={asset("img/card-breathe.webp")} alt="" loading="lazy" />
            <b>{t("Breathing")}</b>
            <span>{t("One calming minute")}</span>
          </Link>
          <Link href="/meditate/timer/" className="quick">
            <img src={asset("img/card-timer.webp")} alt="" loading="lazy" />
            <b>{t("Silent timer")}</b>
            <span>{t("With bells")}</span>
          </Link>
          <Link href="/sleep/" className="quick">
            <img src={asset("img/card-sleep.webp")} alt="" loading="lazy" />
            <b>{t("Sleep")}</b>
            <span>{t("Sounds and music")}</span>
          </Link>
        </div>

        <div className="section-head">
          <h2>{t("Guided meditations")}</h2>
          <Link href="/meditate/">{t("All")} →</Link>
        </div>
        <div className="tiles">
          {TOPICS.map((t_) => (
            <Link key={t_.id} href={`/meditate/${t_.id}/`} className="tile">
              <img src={asset(t_.image)} alt="" loading="lazy" />
              <span className="pill">{t_.isNew ? t("New") + " · " : ""}{t("5 to 20 min")}</span>
              <h3>{t(t_.title)}</h3>
              <p>{t(t_.subtitle)}</p>
            </Link>
          ))}
        </div>

        <div className="section-head">
          <h2>{t("Quick picks")}</h2>
        </div>
        <div className="rail">
          {PICKS.map((p) => {
            const t_ = findTopic(p.topic)!;
            return (
              <Link key={`${p.topic}-${p.minutes}`} href={`/meditate/${p.topic}/?min=${p.minutes}`} className="mini">
                <div className="img">
                  <img src={asset(t_.image)} alt="" loading="lazy" />
                  <span className="pill">{t("{n} min", { n: p.minutes })}</span>
                </div>
                <b>{t(p.label)}</b>
                <span>{t(t_.title)}</span>
              </Link>
            );
          })}
        </div>

        <div className="section-head">
          <h2>{t("Your day")}</h2>
          <Link href="/progress/">{t("Progress")} →</Link>
        </div>
        <div className="home-grid">
          <div className="glass-card checkin">
            <div className="checkin-top">
              <b>{t("How are you feeling right now?")}</b>
              <span className="streak" title={t("day streak")}>
                <i aria-hidden /> {t("{n}-day streak", { n: s.streak })}
              </span>
            </div>
            <div className="mood-row" role="group" aria-label={t("Mood")}>
              {MOODS.map((m) => (
                <button
                  key={m.value}
                  className="mood-btn"
                  aria-pressed={todayMood?.mood === m.value}
                  aria-label={t(m.label)}
                  title={t(m.label)}
                  onClick={() => addMood(m.value)}
                >
                  {m.face}
                </button>
              ))}
            </div>
            {todayMood && todayMood.mood <= 2 && (
              <p className="small muted" style={{ margin: 0 }}>
                {t("A tough day. Maybe")} <Link href="/meditate/calm/?min=5">{t("Five minutes of calm")}</Link> {t("would help. And if it is very hard,")}{" "}
                <Link href="/help/">{t("there is someone to talk to")}</Link>.
              </p>
            )}
          </div>
          <div className="stat-row" style={{ margin: 0 }} aria-label={t("Your summary")}>
            <div className="stat">
              <b>{s.todayMinutes}</b>
              <span>{t("minutes today")}</span>
            </div>
            <div className="stat">
              <b>{s.totalMinutes}</b>
              <span>{t("minutes in total")}</span>
            </div>
            <div className="stat">
              <b>{s.sessionsCount}</b>
              <span>{t("sessions")}</span>
            </div>
          </div>
        </div>

        <footer className="footer-note">
          <span>{t("{brand} is a personal wellbeing app and not a substitute for treatment. Your data is protected and synced to your account only.", { brand })}</span>
          <span style={{ display: "flex", gap: 18 }}>
            <Link href="/" style={{ color: "var(--muted)" }}>
              {t("About {brand}", { brand })}
            </Link>
            <Link href="/help/">{t("Need help now?")}</Link>
          </span>
        </footer>
      </div>
    </div>
  );
}
