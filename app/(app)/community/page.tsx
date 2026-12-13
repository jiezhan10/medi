"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { CHALLENGES, challengeProgress } from "@/lib/challenges";
import { SITE } from "@/lib/brand";

interface Stats {
  minutes_today: number;
  people_today: number;
  members: Record<string, number>;
}

export default function CommunityPage() {
  const { t, brand } = useI18n();
  const { user } = useAuth();
  const state = useStore();
  const [stats, setStats] = useState<Stats | null>(null);
  const [joined, setJoined] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);

  const load = useCallback(async () => {
    const [st, mem] = await Promise.all([
      supabase.rpc("nasma_community_stats"),
      user ? supabase.from("nasma_challenge_members").select("challenge_slug,joined_at") : Promise.resolve({ data: [], error: null }),
    ]);
    if (st.error || mem.error) {
      setOffline(true);
      return;
    }
    setOffline(false);
    setStats(st.data as Stats);
    const map: Record<string, string> = {};
    for (const m of (mem.data ?? []) as { challenge_slug: string; joined_at: string }[]) map[m.challenge_slug] = m.joined_at;
    setJoined(map);
  }, [user]);

  useEffect(() => {
    void load();
  }, [load]);

  async function join(slug: string) {
    if (!user) return;
    setBusy(slug);
    const { error } = await supabase.from("nasma_challenge_members").insert({ user_id: user.id, challenge_slug: slug });
    if (!error) setJoined((j) => ({ ...j, [slug]: new Date().toISOString() }));
    await load();
    setBusy(null);
  }

  async function leave(slug: string) {
    if (!user || !window.confirm(t("Leave the challenge? Your progress in it will be erased."))) return;
    setBusy(slug);
    await supabase.from("nasma_challenge_members").delete().eq("user_id", user.id).eq("challenge_slug", slug);
    setJoined((j) => {
      const n = { ...j };
      delete n[slug];
      return n;
    });
    await load();
    setBusy(null);
  }

  async function share() {
    const text = t("I practice breathing and meditation with {brand}. Come join:", { brand });
    try {
      if (navigator.share) await navigator.share({ title: brand, text, url: SITE });
      else {
        await navigator.clipboard.writeText(`${text} ${SITE}`);
        window.alert(t("Link copied."));
      }
    } catch {
      // Share sheet dismissed.
    }
  }

  return (
    <>
      <h1>{t("Community and challenges")}</h1>
      <p className="lead">{t("Practice together. No public profiles, only shared numbers and shared challenges.")}</p>

      <div className="stat-row">
        <div className="stat">
          <b>{stats ? stats.people_today : "·"}</b>
          <span>{t("people practiced today")}</span>
        </div>
        <div className="stat">
          <b>{stats ? stats.minutes_today : "·"}</b>
          <span>{t("minutes together today")}</span>
        </div>
      </div>
      {offline && <p className="small muted">{t("No connection right now. Data will update when it returns.")}</p>}

      <h2>{t("Challenges")}</h2>
      <div className="challenge-list">
        {CHALLENGES.map((c) => {
          const at = joined[c.slug];
          const done = at ? challengeProgress(state.sessions, c, at) : 0;
          const finished = at && done >= c.days;
          const members = stats?.members?.[c.slug] ?? 0;
          return (
            <div className="card challenge" key={c.slug}>
              <div className="ch-head">
                <b>{t(c.title)}</b>
                <span className="pill-n">{t("{n} days", { n: c.days })}</span>
              </div>
              <p className="small muted" style={{ margin: "4px 0 10px" }}>{t(c.text)}</p>
              {at ? (
                <>
                  <div className="ch-bar" role="progressbar" aria-valuemin={0} aria-valuemax={c.days} aria-valuenow={done}>
                    <i style={{ width: `${(done / c.days) * 100}%` }} />
                  </div>
                  <div className="ch-foot">
                    <span className="small">{finished ? t("🎉 You completed the challenge!") : t("{done} of {days} days", { done, days: c.days })}</span>
                    <button className="linkish" disabled={busy === c.slug} onClick={() => leave(c.slug)}>{t("Leave")}</button>
                  </div>
                </>
              ) : (
                <div className="ch-foot">
                  <span className="small muted">{members > 0 ? t("{n} participants", { n: members }) : t("Be the first")}</span>
                  <button className="btn" style={{ minHeight: 40, padding: "0 18px" }} disabled={busy === c.slug || !user} onClick={() => join(c.slug)}>
                    {t("Join")}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <h2>{t("Invite friends")}</h2>
      <button className="btn secondary block" onClick={share}>{t("Share the app")}</button>
    </>
  );
}
