import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource-variable/caveat/wght.css";
// Simplified Chinese: serif for display, sans for body. The hand font (Jason Handwriting 7, subset) is in fieldnote.css. The packages slice by
// unicode-range, so a phone only downloads the pieces for the characters it shows.
import "@fontsource-variable/noto-serif-sc/wght.css";
import "@fontsource/noto-sans-sc/400.css";
import "@fontsource/noto-sans-sc/500.css";
import SwRegister from "@/components/SwRegister";
import LangSync from "@/components/LangSync";
import FlowerDefs from "@/components/FlowerDefs";
import IconDefs from "@/components/IconDefs";
import AuthProvider from "@/lib/auth";
import "./globals.css";
import "./nasma.css";
import "./fieldnote.css";
import "./practice.css";
import "./home.css";
import "./you.css";
import { SCENES, themeScript } from "@/lib/scenes";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Fieldnote",
  description: "冥想与呼吸，练习慢慢生长。A meditation app that grows a field. Guided meditation, breathing and sleep in Chinese and English.",
  openGraph: {
    title: "Fieldnote",
    description: "练习，慢慢生长。Practice that grows.",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    type: "website",
    images: [{ url: `${base}/img/og.jpg`, width: 1200, height: 630 }],
  },
  manifest: `${base}/manifest.webmanifest`,
  icons: {
    icon: [{ url: `${base}/icons/icon-192.png`, sizes: "192x192", type: "image/png" }],
    apple: [{ url: `${base}/icons/apple-touch-icon.png`, sizes: "180x180" }],
  },
  appleWebApp: { capable: true, title: "Fieldnote", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: SCENES.honey.themeColor, // the morning scene; the head script updates it by hour
};

// Picks the scene from the clock before first paint (built from lib/scenes.ts, so it follows `sceneOfHour`).
const THEME_SCRIPT = themeScript();

// The exported pages are written in the default language (Chinese). For a visitor who chose English, hide the page
// until React has switched it, so no Chinese frame shows first. LangSync removes the flag; the timer is a safety net.
const BOOT_SCRIPT = `try{if(localStorage.getItem("nasma:lang")==="en"){var e=document.documentElement;e.lang="en";e.setAttribute("data-boot","en");setTimeout(function(){e.removeAttribute("data-boot")},2500)}}catch(_){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans" dir="ltr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        <FlowerDefs />
        <IconDefs />
        <AuthProvider>
          {children}
          <LangSync />
        </AuthProvider>
        <SwRegister />
      </body>
    </html>
  );
}
