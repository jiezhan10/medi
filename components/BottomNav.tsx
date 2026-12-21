"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import Icon from "./Icon";
import type { IconName } from "@/lib/icon-symbols";

// Four tabs: Today, Practice, Field, You. `match` lists the routes that keep a tab active.
const ITEMS: { href: string; match: string[]; label: string; icon: IconName }[] = [
  { href: "/app/", match: ["/app/"], label: "Today", icon: "today" },
  { href: "/practice/", match: ["/practice/", "/breathe/", "/meditate/", "/sleep/"], label: "Practice", icon: "practice" },
  { href: "/field/", match: ["/field/"], label: "Field", icon: "field" },
  { href: "/you/", match: ["/you/", "/progress/", "/account/", "/community/"], label: "You", icon: "you" },
];

export default function BottomNav() {
  const { t } = useI18n();
  const pathname = usePathname();
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return (
    <nav className="bottom-nav" aria-label={t("Main navigation")}>
      <ul>
        {ITEMS.map((item) => {
          const active = item.match.some((m) => normalized.startsWith(m));
          return (
            <li key={item.href}>
              <Link href={item.href} aria-current={active ? "page" : undefined}>
<Icon name={item.icon} />
                {t(item.label)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
