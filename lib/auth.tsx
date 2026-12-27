"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import { forgetOwner, reconcile, startSync, stopSync } from "./sync";
import { resetLocal } from "./store";
import { SITE } from "./brand";

export type SyncState = "off" | "syncing" | "ok" | "error";

interface AuthValue {
  user: User | null;
  loading: boolean;
  sync: SyncState;
  signIn(email: string, password: string): Promise<string | null>;
  signUp(email: string, password: string, name: string, lang: string): Promise<{ error: string | null; needsConfirm: boolean }>;
  signOut(): Promise<void>;
  sendReset(email: string): Promise<string | null>;
  setPassword(password: string): Promise<string | null>;
  deleteAccount(): Promise<string | null>;
  syncNow(): Promise<void>;
}

const Ctx = createContext<AuthValue | null>(null);

export function useAuth(): AuthValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth outside AuthProvider");
  return v;
}

/**
 * The signed-in user as last saved on this device. Used when the access token has run out while there is no network:
 * Supabase then cannot renew it and reports no session, which would lock a signed-in person out of an app that is meant to work offline.
 * A token the server really rejected is removed from storage, so this only finds a user who is still signed in.
 */
function storedUser(): User | null {
  try {
    const raw = window.localStorage.getItem("nasma:auth");
    const parsed = raw ? (JSON.parse(raw) as { user?: User; refresh_token?: string }) : null;
    return parsed?.user && parsed.refresh_token ? parsed.user : null;
  } catch {
    return null;
  }
}

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const origin = () => (typeof window === "undefined" ? SITE : window.location.origin + base);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [offlineUser, setOfflineUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sync, setSync] = useState<SyncState>("off");

  const run = useCallback(async (userId: string) => {
    setSync("syncing");
    startSync(userId);
    const r = await reconcile(userId);
    setSync(r.ok ? "ok" : "error");
  }, []);

  useEffect(() => {
    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return;
      setSession(data.session);
      setOfflineUser(data.session ? null : storedUser());
      setLoading(false);
      if (data.session) void run(data.session.user.id);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, s) => {
      setSession(s);
      if (s) setOfflineUser(null);
      if (event === "SIGNED_IN" && s) void run(s.user.id);
      if (event === "SIGNED_OUT") {
        setOfflineUser(null);
        stopSync();
        setSync("off");
      }
    });
    // Come back online or return to the tab: push anything written while offline.
    const onOnline = () =>
      supabase.auth.getSession().then(({ data }) => {
        if (!data.session) return;
        setSession(data.session);
        setOfflineUser(null);
        void run(data.session.user.id);
      });
    window.addEventListener("online", onOnline);
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
      window.removeEventListener("online", onOnline);
    };
  }, [run]);

  const value = useMemo<AuthValue>(
    () => ({
      user: session?.user ?? offlineUser,
      loading,
      sync,
      async signIn(email, password) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        return error ? error.message : null;
      },
      async signUp(email, password, name, lang) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: name, nasma_lang: lang }, emailRedirectTo: `${origin()}/app/` },
        });
        if (error) return { error: error.message, needsConfirm: false };
        if (data.user) {
          // Best effort: the profile row is created once there is a session (immediately when email confirmation is off).
          if (data.session) await supabase.from("nasma_profiles").upsert({ user_id: data.user.id, display_name: name, lang });
        }
        return { error: null, needsConfirm: !data.session };
      },
      async signOut() {
        await supabase.auth.signOut();
        forgetOwner();
        resetLocal();
      },
      async sendReset(email) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin()}/reset/` });
        return error ? error.message : null;
      },
      async setPassword(password) {
        const { error } = await supabase.auth.updateUser({ password });
        return error ? error.message : null;
      },
      async deleteAccount() {
        const { error } = await supabase.rpc("nasma_delete_account");
        if (error) return error.message;
        await supabase.auth.signOut();
        forgetOwner();
        resetLocal();
        return null;
      },
      async syncNow() {
        if (session) await run(session.user.id);
      },
    }),
    [session, offlineUser, loading, sync, run],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
