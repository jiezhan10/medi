"use client";

import { htmlLang, LANGS, setLang, useLang } from "@/lib/i18n";

export default function LangSwitcher({ onChange }: { onChange?: (l: "zh" | "en") => void }) {
  const lang = useLang();
  return (
    <div className="seg lang-seg" role="group" aria-label="Language · 语言">
      {LANGS.map((l) => (
        <button
          key={l.id}
          lang={htmlLang(l.id)}
          aria-pressed={lang === l.id}
          onClick={() => {
            setLang(l.id);
            onChange?.(l.id);
          }}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
