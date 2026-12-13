"use client";

import Link from "next/link";
import "@fontsource/bellefair/400.css";
import "./landing.css";
import { asset, DURATIONS, TOPICS } from "@/lib/guided";
import BreathDemo from "@/components/landing/BreathDemo";
import { MusicShelf, SampleButton } from "@/components/landing/AudioPreview";
import LangSwitcher from "@/components/LangSwitcher";
import Orb from "@/components/landing/Orb";
import Tilt from "@/components/landing/Tilt";
import Reveal from "@/components/landing/Reveal";
import PhoneMock from "@/components/landing/PhoneMock";
import { useI18n } from "@/lib/i18n";

const FEATURES = [
  { title: "Female or male voice", text: "Every meditation is recorded in two soft voices. Pick the one you like to hear." },
  { title: "Two languages", text: "Chinese and English, both reading left to right, with a one-tap switch." },
  { title: "Community and challenges", text: "Challenges from 7 to 30 days, and shared numbers on who practiced today, with no public profiles." },
  { title: "Synced captions", text: "The sentence being spoken appears on screen, so you can follow even without headphones." },
  { title: "Keeps playing with the screen locked", text: "Put the phone down and close your eyes. Full control from the lock screen." },
  { title: "Works offline", text: "Save a meditation to your device with one tap and listen on a flight or anywhere without signal." },
  { title: "No account, no ads", text: "Open the app and start. Your progress stays on your device. No sign-in, no ads and no selling your data." },
  { title: "Original music", text: "Eight pieces made for the moment, in a clean continuous loop, with no licensing worries." },
];

export default function Landing() {
  const { t, brand } = useI18n();
  return (
    <div className="lp">
      <header className="lp-nav">
        <div className="lp-wrap lp-nav-in">
          <Link href="/" className="lp-brand" aria-label={brand}>
            <span className="lp-brand-dot" aria-hidden />
            {brand}
          </Link>
          <nav aria-label={t("Page navigation")} className="lp-links">
            <a href="#collections">{t("Meditations")}</a>
            <a href="#music">{t("Music")}</a>
            <a href="#inside">{t("In the app")}</a>
          </nav>
          <Link href="/app/" className="lp-btn small">
            {t("Open the app")}
          </Link>
        </div>
      </header>

      <section className="lp-hero">
        <div className="lp-sky" aria-hidden />
        <div className="lp-wrap lp-hero-grid">
        <div className="lp-hero-in">
          <p className="lp-eyebrow">{t("Guided meditation · breathing · sleep")}</p>
          <h1 className="lp-display">
            {t("One moment")}
            <br />
            {t("of calm.")}
          </h1>
          <p className="lp-lead">
            {t("Guided meditations of 5 to 20 minutes, in a soft voice with original music underneath. For the morning, a stressful midday and before sleep.")}
          </p>
          <div className="lp-ctas">
            <Link href="/app/" className="lp-btn">
              {t("Start now, free")}
            </Link>
            <SampleButton />
          </div>
          <ul className="lp-facts" aria-label={brand}>
            <li>
              <b>{TOPICS.length}</b> {t("guided tracks")}
            </li>
            <li>
              <b>{TOPICS.length * DURATIONS.length * 2}</b> {t("recordings")}
            </li>
            <li>
              <b>8</b> {t("music pieces")}
            </li>
          </ul>
        </div>
        <div className="lp-orb-wrap" aria-hidden>
          <Orb />
          <span className="lp-orb-chip o1">{t("Inhale")}</span>
          <span className="lp-orb-chip o2">{t("Exhale")}</span>
        </div>
        </div>
      </section>

      <section className="lp-names" aria-label={brand}>
        <div className="lp-wrap lp-names-in">
          <Reveal className="lp-name zh"><b lang="zh">此刻</b><span lang="zh">片刻宁静</span></Reveal>
          <Reveal className="lp-name en" delay={120}><b lang="en">Medi</b><span lang="en">A moment of calm</span></Reveal>
        </div>
      </section>

      <section className="lp-section lp-breath-sec" aria-labelledby="breath-h">
        <div className="lp-wrap lp-breath-grid">
          <div>
            <p className="lp-eyebrow">{t("Before you go on")}</p>
            <h2 id="breath-h" className="lp-h2">
              {t("One breath with us.")}
            </h2>
            <p className="lp-text">
              {t("Four seconds in, six seconds out. A longer exhale than inhale slows the heart rate and tells your body it is safe. That is the whole secret, and you can do it anywhere.")}
            </p>
            <Link href="/breathe/" className="lp-link">
              {t("Four more breathing exercises")} →
            </Link>
          </div>
          <BreathDemo />
        </div>
      </section>

      <section id="collections" className="lp-section" aria-labelledby="col-h">
        <div className="lp-wrap">
          <p className="lp-eyebrow">{t("The tracks")}</p>
          <h2 id="col-h" className="lp-h2">
            {t("What do you need now?")}
          </h2>
          <div className="lp-cols">
            {TOPICS.map((x) => (
              <Tilt key={x.id} className="lp-col-tilt"><Link href={`/meditate/${x.id}/`} className="lp-col">
                <img src={asset(x.image)} alt="" loading="lazy" />
                <span className="lp-col-body">
                  {x.isNew && <span className="lp-new">{t("New")}</span>}
                  <b>{t(x.title)}</b>
                  <span>{t(x.subtitle)}</span>
                  <small>{t("{list} minutes", { list: DURATIONS.join(" · ") })}</small>
                </span>
              </Link></Tilt>
            ))}
          </div>
        </div>
      </section>

      <section id="music" className="lp-section" aria-labelledby="music-h">
        <div className="lp-wrap">
          <p className="lp-eyebrow">{t("Background music")}</p>
          <h2 id="music-h" className="lp-h2">
            {t("Waves, Tibetan bowls and mantra.")}
          </h2>
          <p className="lp-text">
            {t("Every meditation comes with music looping softly under the voice. You can switch it, lower it or turn it off. Tap a piece to listen.")}
          </p>
          <MusicShelf />
        </div>
      </section>

      <section id="inside" className="lp-section" aria-labelledby="inside-h">
        <div className="lp-wrap lp-inside">
          <PhoneMock />
          <div>
            <p className="lp-eyebrow">{t("In the app")}</p>
            <h2 id="inside-h" className="lp-h2">
              {t("Built for real moments.")}
            </h2>
            <ul className="lp-features">
              {FEATURES.map((f) => (
                <li key={f.title}>
                  <b>{t(f.title)}</b>
                  <span>{t(f.text)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="lp-section" aria-labelledby="install-h">
        <div className="lp-wrap lp-install">
          <h2 id="install-h" className="lp-h2">
            {t("On your home screen, like an app.")}
          </h2>
          <div className="lp-install-grid">
            <div>
              <b>iPhone</b>
              <span>{t("Open in Safari, tap the Share button and choose Add to Home Screen.")}</span>
            </div>
            <div>
              <b>Android</b>
              <span>{t("Open in Chrome and choose Install app from the menu.")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="lp-final">
        <div className="lp-wrap lp-final-in">
          <h2 className="lp-display small">{t("Got a moment?")}</h2>
          <p className="lp-lead">{t("Five minutes is enough to begin.")}</p>
          <Link href="/meditate/calm/?min=5" className="lp-btn">
            {t("Five minutes of calm")}
          </Link>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-wrap lp-footer-in">
          <span>{t("{brand} is a personal wellbeing app and is not a substitute for medical or mental health care.", { brand })}</span>
          <LangSwitcher />
          <Link href="/help/">{t("Struggling right now? There is someone to talk to")}</Link>
        </div>
      </footer>
    </div>
  );
}
