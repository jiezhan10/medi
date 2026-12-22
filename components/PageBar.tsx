"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import Icon from "./Icon";

/** Top bar of the Practice screens (K14 to K18): a back arrow on the left, icon buttons on the right. */
export default function PageBar({ back, right }: { back: string; right?: React.ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="pbar">
      <Link href={back} className="pbar-btn" aria-label={t("Back")}>
        <Icon name="chevron-left" size={24} />
      </Link>
      {right && <div className="pbar-right">{right}</div>}
    </div>
  );
}
