// One place for the product name. Change here to rename the app everywhere.
export const BRAND = { zh: "Fieldnote", en: "Fieldnote" } as const;

// When true, the app screens require a signed-in account (and accounts, sync and community are shown).
// When false the app is fully local: no login, and the account and community screens are hidden.
// On: an iPhone wipes a home-screen app's local storage when its icon is removed, so the cloud copy is what survives a re-add.
export const REQUIRE_LOGIN = true;

export const SUPABASE_URL = "https://rwikcptjpfibvhbzsitv.supabase.co";
// Publishable key: safe to ship in the browser. Access is enforced by row level security.
export const SUPABASE_KEY = "sb_publishable_xrW8jjF8GYGVjZYXv9DulQ_t1DTRf5V";

export const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://stilla-cd3.pages.dev";
