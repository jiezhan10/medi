import type { Metadata, Viewport } from "next";
import "@fontsource-variable/heebo";
import SwRegister from "@/components/SwRegister";
import LangSync from "@/components/LangSync";
import AuthProvider from "@/lib/auth";
import "./globals.css";
import "./nasma.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "此刻 · Medi",
  description: "引导冥想、呼吸与睡眠，支持中文和英文。Guided meditation, breathing and sleep in Chinese and English.",
  openGraph: {
    title: "Medi · 此刻",
    description: "用你的语言，享受片刻宁静。A moment of calm, in your language.",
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
  appleWebApp: { capable: true, title: "Medi", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#15152a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh" dir="ltr">
      <body>
        <AuthProvider>
          {children}
          <LangSync />
        </AuthProvider>
        <SwRegister />
      </body>
    </html>
  );
}
