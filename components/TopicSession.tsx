"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { asset, DURATIONS, MUSIC, topic as findTopic, VOICES, type Minutes, type MusicId, type TopicId } from "@/lib/guided";
import { GuidedSession } from "@/lib/session";
import { setLastGuided, updateSettings, useStore } from "@/lib/store";
import GuidedPlayer from "./GuidedPlayer";
import OfflineButton from "./OfflineButton";
import { sessionUrl, musicUrl } from "@/lib/guided";

export default function TopicSession({ topicId }: { topicId: TopicId }) {
  const { t: tt } = useI18n();
  const t = findTopic(topicId)!;
  const { settings } = useStore();
  const [minutes, setMinutes] = useState<Minutes>(10);
  const [music, setMusic] = useState<MusicId | "none">(t.defaultMusic);
  const [session, setSession] = useState<GuidedSession | null>(null);

  // Read ?min= from the link (the home page links straight to a length) and the saved music choice.
  useEffect(() => {
    const m = Number(new URLSearchParams(location.search).get("min"));
    if (DURATIONS.includes(m as Minutes)) setMinutes(m as Minutes);
  }, []);

  const voice = settings.voice;

  function start() {
    // Created inside the click so phones allow audio to start.
    const s = new GuidedSession(t, minutes, voice, music, settings.musicVolume);
    s.start();
    setLastGuided(t.id, minutes);
    setSession(s);
  }

  return (
    <>
      <section className="page-hero" style={{ minHeight: 280 }}>
        <img src={asset(t.image)} alt="" />
        <div className="ph-copy">
          <Link href="/meditate/" className="pill" style={{ textDecoration: "none", marginBottom: 10 }}>
            {"←"} {tt("All meditations")}
          </Link>
          <h1>{tt(t.title)}</h1>
          <p>{tt(t.subtitle)}</p>
        </div>
      </section>

      <div className="setup">
        <div>
          <span className="lbl small muted" style={{ display: "block", marginBottom: 8 }}>
            {tt("How long?")}
          </span>
          <div className="seg" role="group" aria-label={tt("Length")}>
            {DURATIONS.map((m) => (
              <button key={m} aria-pressed={m === minutes} onClick={() => setMinutes(m)}>
                {tt("{n} min", { n: m })}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="lbl small muted" style={{ display: "block", marginBottom: 8 }}>
            {tt("Guide voice")}
          </span>
          <div className="seg" role="group" aria-label={tt("Voice")}>
            {VOICES.map((v) => (
              <button key={v.id} aria-pressed={v.id === voice} onClick={() => updateSettings({ voice: v.id })}>
                {tt(v.label)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="lbl small muted" style={{ display: "block", marginBottom: 8 }}>
            {tt("Background music")}
          </span>
          <div className="music-grid" role="group" aria-label={tt("Music")}>
            {MUSIC.map((m) => (
              <button key={m.id} className="music-opt" aria-pressed={music === m.id} onClick={() => setMusic(m.id)}>
                <img src={asset(m.image)} alt="" loading="lazy" />
                <span className="mo-text">
                  <b>{tt(m.name)}</b>
                  <span>{tt(m.description)}</span>
                </span>
              </button>
            ))}
            <button className="music-opt" aria-pressed={music === "none"} onClick={() => setMusic("none")}>
              <span className="mo-none" aria-hidden>∅</span>
              <span className="mo-text">
                <b>{tt("No music")}</b>
                <span>{tt("Just the voice and the silence")}</span>
              </span>
            </button>
          </div>
        </div>

        <button className="btn big block" onClick={start}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
            <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
          </svg>
          {tt("Start · {n} minutes", { n: minutes })}
        </button>

        <OfflineButton
          urls={[sessionUrl(t.id, minutes, voice), ...(music === "none" ? [] : [musicUrl(music)])]}
          label={tt("Save for offline use ({n} min)", { n: minutes })}
        />

        <p className="small muted" style={{ margin: 0 }}>
          {t.id === "sleep"
            ? tt("The meditation ends quietly, with no bell, so you can fall asleep. You can turn the screen off, the voice will continue.")
            : tt("Headphones recommended. You can turn the screen off, the voice will continue. When your thoughts wander, simply return to the breath.")}
        </p>
      </div>

      {session && (
        <GuidedPlayer
          session={session}
          voice={voice}
          musicVolume={settings.musicVolume}
          onClose={() => setSession(null)}
        />
      )}
    </>
  );
}
