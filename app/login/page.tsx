"use client";

import Link from "next/link";
import FlowerMark from "@/components/FlowerMark";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { useI18n } from "@/lib/i18n";
import LangSwitcher from "@/components/LangSwitcher";
import { asset } from "@/lib/guided";

type Mode = "in" | "up" | "forgot";

export default function LoginPage() {
  const { t, lang, brand } = useI18n();
  const { user, loading, signIn, signUp, sendReset } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user) router.replace("/app/");
  }, [loading, user, router]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    try {
      if (mode === "in") {
        const err = await signIn(email.trim(), password);
        if (err) setError(friendly(err));
      } else if (mode === "up") {
        if (password.length < 8) {
          setError(t("The password must be at least 8 characters."));
          return;
        }
        const r = await signUp(email.trim(), password, name.trim(), lang);
        if (r.error) setError(friendly(r.error));
        else if (r.needsConfirm) setInfo(t("We sent you a confirmation email. Tap the link in it and then sign in."));
      } else {
        const err = await sendReset(email.trim());
        if (err) setError(friendly(err));
        else setInfo(t("If an account exists with this email, we sent it a password reset link."));
      }
    } finally {
      setBusy(false);
    }
  }

  function friendly(msg: string) {
    const m = msg.toLowerCase();
    if (m.includes("invalid login")) return t("The email or password is incorrect.");
    if (m.includes("already registered") || m.includes("already been registered")) return t("An account with this email already exists. You can sign in.");
    if (m.includes("email not confirmed")) return t("Please confirm your email first. Check your inbox.");
    if (m.includes("rate limit") || m.includes("too many")) return t("Too many attempts. Try again in a few minutes.");
    if (m.includes("password")) return t("The password is too weak. Use at least 8 characters.");
    return t("Something went wrong. Try again.");
  }

  const title = mode === "in" ? t("Welcome back") : mode === "up" ? t("Create an account") : t("Reset password");

  return (
    <div className="auth-shell">
      <img className="auth-bg" src={asset("img/hero-night.webp")} alt="" />
      <div className="auth-card">
        <Link href="/" className="brand" aria-label={brand}>
          <FlowerMark className="brand-dot" />
          {brand}
        </Link>
        <h1>{title}</h1>
        <p className="muted small" style={{ margin: "0 0 16px" }}>
          {mode === "up" ? t("One account for all your devices. Your progress is saved and synced.") : mode === "in" ? t("Sign in to continue where you left off.") : t("We will send you a link to choose a new password.")}
        </p>

        <form onSubmit={submit} className="auth-form">
          {mode === "up" && (
            <label>
              <span>{t("What should we call you?")}</span>
              <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} />
            </label>
          )}
          <label>
            <span>{t("Email")}</span>
            <input type="email" inputMode="email" autoComplete="email" required dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          {mode !== "forgot" && (
            <label>
              <span>{t("Password")}</span>
              <input
                type="password"
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                required
                minLength={mode === "up" ? 8 : 1}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          )}
          {error && <p className="auth-msg err" role="alert">{error}</p>}
          {info && <p className="auth-msg ok" role="status">{info}</p>}
          <button className="btn big block" type="submit" disabled={busy}>
            {busy ? t("One moment...") : mode === "in" ? t("Sign in") : mode === "up" ? t("Create account") : t("Send link")}
          </button>
        </form>

        <div className="auth-links">
          {mode === "in" && (
            <>
              <button onClick={() => { setMode("up"); setError(null); setInfo(null); }}>{t("No account? Sign up")}</button>
              <button onClick={() => { setMode("forgot"); setError(null); setInfo(null); }}>{t("Forgot password")}</button>
            </>
          )}
          {mode !== "in" && <button onClick={() => { setMode("in"); setError(null); setInfo(null); }}>{t("Have an account? Sign in")}</button>}
        </div>

        <LangSwitcher />
        <p className="small muted" style={{ margin: "14px 0 0", textAlign: "center" }}>
          {t("Your email is used only for signing in and syncing. No ads and no selling your data.")}
        </p>
      </div>
    </div>
  );
}
