"use client";

import { useI18n } from "@/lib/i18n";
import type { Part } from "@/lib/flowers";
import { sceneOfPart } from "@/lib/scenes";
import Icon from "./Icon";

// The frame shared by the breath and meditation screens: close button, hand label, sun or moon (stars at night),
// the hill at the bottom. The theme is the one in force when the session started and stays for the whole session.
export default function SessionFrame({
  theme,
  hand,
  onClose,
  right,
  children,
  footer,
  label,
}: {
  theme: Part;
  hand: string;
  onClose: () => void;
  right?: React.ReactNode;
  children: React.ReactNode;
  footer: React.ReactNode;
  label: string;
}) {
  const { t } = useI18n();
  return (
    <div className="session" data-theme={sceneOfPart(theme).theme} role="dialog" aria-modal="true" aria-label={label}>
      <div className="session-sky" aria-hidden>
        {theme === "night" ? (
          <>
            <svg className="moon" viewBox="0 0 40 40">
              <circle cx="20" cy="20" r="18" fill="#F5F2EA" />
              <circle cx="27" cy="16" r="15" fill="#26293A" />
            </svg>
            {[[14, 22], [30, 40], [52, 18], [70, 34], [88, 24]].map(([x, y], i) => (
              <i key={i} className="star" style={{ left: `${x}%`, top: `${y}%` }} />
            ))}
          </>
        ) : (
          <i className="sun" />
        )}
      </div>
      <div className="session-hill" aria-hidden />
      <button className="session-close" onClick={onClose} aria-label={t("Close")}>
        <Icon name="close" size={20} />
      </button>
      {right && <div className="session-right">{right}</div>}
      <p className="hand session-hand">{t(hand)}</p>
      <div className="session-body">{children}</div>
      <div className="session-foot">{footer}</div>
    </div>
  );
}

export function TimeBar({ elapsed, total, format }: { elapsed: number; total: number; format: (s: number) => string }) {
  const p = total ? Math.min(1, Math.max(0, elapsed / total)) : 0;
  return (
    <div className="tbar" dir="ltr">
      <div className="tbar-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)}>
        <i style={{ width: `${p * 100}%` }} />
      </div>
      <div className="tbar-times">
        <span>{format(elapsed)}</span>
        <span>{format(total)}</span>
      </div>
    </div>
  );
}

export function ReplayIcon() {
  return <Icon name="replay" />;
}

export function SoundIcon({ on }: { on: boolean }) {
  return <Icon name={on ? "sound-on" : "sound-off"} />;
}

export function PauseButton({ playing, onClick, labelPause, labelPlay }: { playing: boolean; onClick: () => void; labelPause: string; labelPlay: string }) {
  return (
    <button className="session-main" onClick={onClick} aria-label={playing ? labelPause : labelPlay}>
      <Icon name={playing ? "pause" : "play"} size={28} />
    </button>
  );
}
