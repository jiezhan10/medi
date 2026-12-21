"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { useI18n } from "@/lib/i18n";
import LangSwitcher from "@/components/LangSwitcher";

export default function AccountPage() {
  const { t } = useI18n();
  const { user, sync, syncNow, signOut, setPassword, deleteAccount } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    supabase
      .from("nasma_profiles")
      .select("display_name")
      .eq("user_id", user.id)
      .maybeSingle()
      .then(({ data }) => setName(data?.display_name ?? (user.user_metadata?.display_name as string) ?? ""));
  }, [user]);

  async function saveName() {
    if (!user) return;
    const lang = document.documentElement.lang.startsWith("zh") ? "zh" : "en";
    await supabase.from("nasma_profiles").upsert({ user_id: user.id, display_name: name.trim(), lang });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  }

  async function changePw(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) return setMsg(t("The password must be at least 8 characters."));
    const err = await setPassword(pw);
    setMsg(err ? t("Something went wrong. Try again.") : t("Password updated."));
    if (!err) setPw("");
  }

  async function remove() {
    if (!window.confirm(t("Permanently delete the account and all data? This cannot be undone."))) return;
    const err = await deleteAccount();
    if (err) setMsg(t("Something went wrong. Try again."));
    else router.replace("/login/");
  }

  const syncLabel = { off: t("Not signed in"), syncing: t("Syncing..."), ok: t("Synced"), error: t("Sync failed, we will try again when the connection returns") }[sync];

  return (
    <>
      <h1>{t("My account")}</h1>
      <p className="lead" dir="ltr" style={{ textAlign: "start" }}>{user?.email}</p>

      <div className="card">
        <div className="toggle-row" style={{ borderTop: "none" }}>
          <span>
            {t("Sync across devices")}
            <br />
            <span className="small muted">{syncLabel}</span>
          </span>
          <button className="btn secondary" style={{ minHeight: 40 }} onClick={() => void syncNow()} disabled={sync === "syncing"}>
            {t("Sync now")}
          </button>
        </div>
      </div>

      <h2>{t("Name")}</h2>
      <div className="card auth-form" style={{ gap: 10 }}>
        <input type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} aria-label={t("Name")} />
        <button className="btn" onClick={saveName}>{saved ? "✓" : t("Save")}</button>
      </div>

      <h2>{t("Language")}</h2>
      <LangSwitcher />

      <h2>{t("Change password")}</h2>
      <form className="card auth-form" onSubmit={changePw} style={{ gap: 10 }}>
        <input type="password" autoComplete="new-password" dir="ltr" minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} aria-label={t("New password")} placeholder={t("New password")} />
        <button className="btn secondary">{t("Update password")}</button>
      </form>
      {msg && <p className="small" role="status">{msg}</p>}

      <h2>{t("Exit")}</h2>
      <button className="btn secondary block" onClick={async () => { await signOut(); router.replace("/login/"); }}>{t("Sign out")}</button>

      <h2>{t("Sensitive area")}</h2>
      <button className="btn secondary block" style={{ color: "var(--warn)", borderColor: "var(--warn)" }} onClick={remove}>
        {t("Delete account and data")}
      </button>
    </>
  );
}
