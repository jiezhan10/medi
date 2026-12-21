"use client";

import BottomNav from "@/components/BottomNav";
import AuthGate from "@/components/AuthGate";
import Splash from "@/components/Splash";

// No header: every screen starts with its own title. Language lives in the You tab.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      <Splash />
      <div className="shell">
        <main className="content">{children}</main>
        <BottomNav />
      </div>
    </AuthGate>
  );
}
