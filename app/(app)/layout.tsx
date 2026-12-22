"use client";

import { usePathname } from "next/navigation";
import BottomNav from "@/components/BottomNav";
import AuthGate from "@/components/AuthGate";
import Splash from "@/components/Splash";
import { hidesTabBar } from "@/lib/nav";

// No header: every screen starts with its own title. Language lives in the You tab.
export default function AppLayout({ children }: { children: React.ReactNode }) {
  const hide = hidesTabBar(usePathname());
  return (
    <AuthGate>
      <Splash />
      <div className={`shell ${hide ? "no-nav" : ""}`}>
        <main className="content">{children}</main>
        {!hide && <BottomNav />}
      </div>
    </AuthGate>
  );
}
