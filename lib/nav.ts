/** Screens with no tab bar (design system K14, K17, K18): Breathe, the sleep sounds list and every program screen. */
export function hidesTabBar(pathname: string) {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (p === "/breathe/" || p === "/sleep/sounds/") return true;
  return p.startsWith("/meditate/") && p !== "/meditate/";
}
