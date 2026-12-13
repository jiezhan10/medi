"use client";

import { useI18n } from "@/lib/i18n";

const LINES = [
  { name: "ERAN: emotional first aid", detail: "24/7, anonymous", tel: "1201", label: "1201" },
  { name: "SAHAR: online support", detail: "Chat, WhatsApp", href: "https://sahar.org.il/", label: "To the site" },
  { name: "NATAL: national trauma support", detail: "Helpline", tel: "1800363363", label: "1-800-363-363" },
  { name: "Magen David Adom", detail: "Medical emergency", tel: "101", label: "101" },
  { name: "Police", detail: "Immediate danger", tel: "100", label: "100" },
];

export default function HelpPage() {
  const { t, brand } = useI18n();
  return (
    <>
      <h1>{t("Help now")}</h1>
      <p className="lead">{t("If it is very hard right now, you are not alone. You can talk to someone now, free of charge.")}</p>

      <div className="notice" style={{ marginBottom: 18 }}>
        {t("If there is immediate danger to life, call ")}<a href="tel:101">101</a> {t(" or ")}<a href="tel:100">100</a>.
      </div>

      <div className="card">
        {LINES.map((l) => (
          <div className="hotline" key={l.name}>
            <span>
              <b>{t(l.name)}</b>
              <br />
              <span className="small muted">{t(l.detail)}</span>
            </span>
            <a className="btn" href={l.tel ? `tel:${l.tel}` : l.href} target={l.href ? "_blank" : undefined} rel="noreferrer">
              {l.tel ? l.label : t(l.label)}
            </a>
          </div>
        ))}
      </div>

      <h2>{t("Outside Israel")}</h2>
      <p className="muted small">
        {t("In the US and Canada: 988. In other countries you can find a helpline at")}{" "}
        <a href="https://findahelpline.com/" target="_blank" rel="noreferrer">
          findahelpline.com
        </a>
        .
      </p>

      <h2>{t("About {brand}", { brand })}</h2>
      <p className="muted small">
        {t("{brand} is a personal wellbeing app: breathing, meditation and sleep. It is not a medical service, does not diagnose and does not replace treatment. Your data stays in your account only and is never sold.", { brand })}
      </p>
    </>
  );
}
