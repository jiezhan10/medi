# Fieldnote design system

The single source of truth for building Fieldnote: brand, tokens, components, motion, illustration, app icon, English and Simplified Chinese typography, tone of voice and wording. Keep this file in the repo (suggested path `docs/design-system.md`) and treat it as the contract with design.

Source: boards F1 to F11 in the Fieldnote design file (F8 to F11 are the Practice screens, K12 to K24). The F series replaces E1 to E11: same layouts, with the Morning and Noon scenes swapped.

**Scene swap (decided 22 Dec 2026, boards F1 to F11).** Morning (6:00 to 11:00) is the **yellow** scene with the Sweet pea family. Noon (11:00 to 17:00) is the **green** scene with the Poppy family. Night is unchanged. The swap covers colours, hero flowers, the four-flower picker, the default flower, Practice flowers and flower heads, the splash, the app icon and the wordmark. Words stay with the hour (greetings, "Morning breath", "Midday reset", the Meditate top card suggestions). All tables in this file follow the new pairing. Implement it with **scene bundles**: one function maps the hour to a bundle (6 to 11 = honey, 11 to 17 = sage, else night), and nothing else may pick colours or flowers from the words "morning" or "noon". A planted flower keeps the flower id it was planted with.
 The numbers were checked against the live boards (Exercises, Home, Splash) on 21 Dec 2026.

**How to read it**
- **Designed** = drawn on the boards. **Proposed** = a sensible default that is not drawn yet and needs a quick confirmation.
- Units are px (CSS) or pt (iOS and Android) on a 390 x 844 phone. For other widths keep the side margins and centre the flower.
- Section numbers are kept stable because the sections refer to each other: Part M uses 1 to 8, Part I uses 9 to 17, the Chinese part uses Z1 to Z4.

| Part | What | Where |
|---|---|---|
| F | Foundations: concept, rules, loop, edge cases | below |
| T | Tokens: colour, type, spacing, radius, CSS variables, icons (T5) | below |
| K | Components and screens, including Practice (K12 to K24) | below |
| M | Motion: breath and meditation animation (sections 1 to 8) | below |
| I | Illustration, flowers, app icon (concept A), wordmark, assets (sections 9 to 17) | below |
| Z | Simplified Chinese: typography, tone of voice, wording | below |
| V | Tone of voice and wording, English | below |
| Appendix | Flower SVG source | end |

---

# Part F: Foundations

## F1. Concept

Fieldnote is a meditation app that keeps a field. Finish a breath or meditation session and you plant one flower in your field. The field is a quiet record of practice, never a score. Name: **Fieldnote** (one word, capital F). Tagline: "a field of quiet days" (简体中文：一片安静的花田).

## F2. The loop

1. **Choose** a session (breath or meditation). Home shows the hour's flower and a suggestion.
2. **Practise.** The flower breathes (breath exercises) or opens slowly (meditations).
3. **Say how you feel** (optional). One of five moods, saved to that day.
4. **Pick and plant.** Choose one of four flowers for the hour, or tap Surprise me.
5. **The field grows.** Week, month and all-time views of the field.

## F3. Rules (do not break these)

1. **One session, one flower.** Every finished session plants exactly one flower.
2. **Four flowers per hour, twelve in all.** The time of day decides which four are offered. The user picks one or taps **Surprise me** (random of the four). Closing the screen or tapping **Not now** also plants a random one of the four. Nothing is lost.
3. **Length and type change nothing.** A 5 minute breath and a 30 minute meditation offer the same four flowers.
4. **Mood is a record.** The check-in is saved to the day and shown read-only on the flower card. It never changes the flower and cannot be edited later.
5. **Nothing wilts.** A missed day is bare ground. No streaks, no scores, no ranking, no loss language.
6. **The field is the user's.** No feed, no comparison. Sharing a picture of the field is optional and comes later.

## F4. Time of day

| Theme | Hours | Default flower |
|---|---|---|
| Morning | 6:00 to 11:00 | Sweet pea |
| Noon | 11:00 to 17:00 | Poppy |
| Night | 17:00 to 6:00 | Iris |

The hour is taken from when the **session ends**. (After the 22 Dec swap, Morning is yellow and Noon is green; see the note at the top.) A session keeps its theme even if it crosses a boundary. The same theme drives Home, the session screens, the flower picker, the field and the app icon.

## F5. Design principles

1. **One flower, one calm motion.** No confetti, no pulses, no extra loops. The flower is the only thing that moves.
2. **The hour decides the scene.** Ground colour, flowers and wording follow the clock.
3. **Nothing wilts, nothing is lost.** See F3.
4. **A field notebook, not a coach.** Short, warm, unhurried words. The hand note is the only element that looks written by a person.
5. **Painted, not stamped.** Flat fills, no outlines, slightly wobbled edges, one contrasting colour at each flower centre.

## F6. App map

| Tab | Contents |
|---|---|
| Today | Greeting and the hour's flower, one suggested session, programmes for later today, this week as a one-line strip |
| Practice | Recently used (last 3, automatic), then Practices: Breathe, Meditate, Sleep. Each opens its own list (K12 to K24) |
| Field | Week, month and all-time field, tap a flower for its card (date, time, session, mood that day) |
| You | Reminders by time of day, mood record (read-only), sound and haptics, account and privacy |

## F7. Edge cases

| Case | Behaviour |
|---|---|
| First session | The field starts as bare ground. The first flower arrives with a short welcome and nothing else. |
| Back after a break | The field is exactly as it was. A few seedlings appear as a welcome. No mention of days missed. |
| Several sessions a day | Each plants a flower. The field gets denser, never capped. |
| Closed without choosing | Not now or closing the picker plants a random one of that hour's four. |
| Stopped early | **Decided:** a session stopped before the halfway mark plants no flower, and nothing negative is said (no warning, no message). Stopped at or after the halfway mark, the session counts as finished and offers the four flowers as usual. |
| Hour boundary | The hour at the end of the session decides the four flowers offered. |

---

# Part T: Tokens

## T1. Colour

Three themes share one token structure; a screen only swaps the values. Contrast is checked: ink on ground 10.3 : 1 (morning), 7.9 : 1 (noon), 12.9 : 1 (night); soft ink on ground at least 5.1 : 1; button text on button at least 5.5 : 1.

| Token | Morning | Noon | Night | Use |
|---|---|---|---|---|
| `bg` Ground | `#F9D88A` | `#BCCEAE` | `#26293A` | Screen background |
| `card` Card | `#FCEBC0` | `#E3EBD8` | `#33374D` | Cards, tiles, mood rows, picker tiles |
| `hill` Hill | `#F0C566` | `#A9BDA0` | `#1F2233` | Hill ellipse at the bottom of session screens |
| `track` Track | `#E6BC62` | `#9DB38F` | `#3C4058` | Progress track, alternate tile colour |
| `line` Line | `#C99A4A` | `#8FA682` | `#4A4E63` | Hairlines, outlines, tab bar top border |
| `soft` Soft ink | `#5A2A45` | `#3F5230` | `#A9B1E3` | Secondary text, hand notes, sub lines |
| `ink` Ink | `#3A2336` | `#2B3224` | `#F5F2EA` | Primary text, icons, progress fill |
| `cta` Button | `#3A2336` | `#B8401C` | `#A9B1E3` | Primary button fill, pause button |
| `ctafg` Button text | `#FFFFFF` | `#FFFFFF` | `#26293A` | Text on the primary button |
| `field` Field | `#F3CF7E` | `#CAD8B8` | `#1C1F30` | The field panel behind planted flowers |
| `sun` Sun or moon | `#FCEFC4` | `#F3E7A8` | `#F5F2EA` | Sun (60 px) or moon (40 px) |

Neutrals outside the app themes: Paper `#F4EFE3` (documents, icon sheet, flower card), Dusk ink `#26293A`, Sheet `#ECE5D3`. Flower colours are in section 10.2 and are never changed by theme.

## T2. Type, English

| Style | Font | Spec | Sample |
|---|---|---|---|
| Display | Fraunces Light 300 | 56 / 60, tracking -0.03em | Fieldnote |
| Title | Fraunces Light 300 | 38 / 42, -0.02em | Begin with one slow breath |
| Home headline | Fraunces Light 300 | 32 / 35 | Take a steady pause |
| Hero card title | Fraunces Light 300 | 28 / 31 | Grow like a sweet pea |
| Heading | Fraunces Light 300 | 26 / 30 | Your field this week |
| Breath instruction | Fraunces Light 300 | 44, -0.02em | Breathe in |
| Meditation title | Fraunces Light 300 | 40, -0.02em | Body scan |
| Body | DM Sans 400 | 16 / 24 | Quiet minutes, planted one at a time. |
| Button | DM Sans 500 | 16 | Plant it |
| Sub line | DM Sans 400 | 16 | four slow counts |
| Caption, time labels | DM Sans 400 | 13 / 18, tabular figures | 12:10 / 20:00 |
| Eyebrow | DM Sans 500 to 600 | 12, uppercase, tracking +0.1em | For later today |
| Hand note | Caveat 600 | 28 (26 on splash, 22 to 24 as inline notes) | a field of quiet days |

Load Fraunces (opsz 9..144, wght 300..600), DM Sans (400, 500, 600) and Caveat (500, 600). The hand font is used only for greetings, session labels and short notes. Never for body text or buttons. Simplified Chinese sizes and fonts are in Part Z.

## T3. Spacing, radius, lines, icons

- **Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64. Screen side margin is 24 on Home, field and picker, 32 on session screens and the check-in.
- **Radius (px):** 14 mood row, 16 Home tile, 18 picker tile, 20 segmented control frame, 22 Home Begin button, 26 Surprise me, 28 hero card and primary button, 44 phone frame, 50% circles.
- **Lines:** hairline 1 px in `line`. Progress bar 3 px. Selected borders 2 px in `ink`.
- **Icons:** 24 x 24, stroke 1.7 to 1.8, round caps and joins, `ink` or `soft`. Tab icons: Today (sun), Practice (flower), Field (sprouts), You (person).
- **Tap targets:** at least 48 x 48.
- **Shadow:** none, except a soft one under the bottom sheet (`0 -8px 24px rgba(0,0,0,0.12)`).

## T4. CSS variables (copy into the app)

```css
:root {
  /* type */
  --font-display: "Fraunces", serif;
  --font-body: "DM Sans", sans-serif;
  --font-hand: "Caveat", cursive;
  /* spacing */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;
  /* radius */
  --r-mood: 14px; --r-tile: 16px; --r-picker: 18px; --r-seg: 20px;
  --r-begin: 22px; --r-surprise: 26px; --r-card: 28px; --r-phone: 44px;
  /* neutrals */
  --paper: #F4EFE3; --dusk: #26293A; --sheet: #ECE5D3;
}
[data-theme="morning"] {
  --bg:#F9D88A; --card:#FCEBC0; --hill:#F0C566; --track:#E6BC62; --line:#C99A4A;
  --soft:#5A2A45; --ink:#3A2336; --cta:#3A2336; --ctafg:#FFFFFF; --field:#F3CF7E; --sun:#FCEFC4;
}
[data-theme="noon"] {
  --bg:#BCCEAE; --card:#E3EBD8; --hill:#A9BDA0; --track:#9DB38F; --line:#8FA682;
  --soft:#3F5230; --ink:#2B3224; --cta:#B8401C; --ctafg:#FFFFFF; --field:#CAD8B8; --sun:#F3E7A8;
}
[data-theme="night"] {
  --bg:#26293A; --card:#33374D; --hill:#1F2233; --track:#3C4058; --line:#4A4E63;
  --soft:#A9B1E3; --ink:#F5F2EA; --cta:#A9B1E3; --ctafg:#26293A; --field:#1C1F30; --sun:#F5F2EA;
}
/* Simplified Chinese: see Part Z, section Z1.2 */
```

Native apps: map the same names to asset-catalog or theme tokens (for example `Fieldnote.Morning.bg`). Choose the theme from the hour (F4), never from the system light or dark setting.

## T5. Iconography

24 line icons on one 24 x 24 grid. Designed on board E7, section 07; the five added for Practice (download states, vibration) are drawn on board E11 and in this file. Updated 22 Dec 2026. Delivered as one SVG sprite, `fieldnote-icons.svg` (source below). Flowers, moods and the app icon are illustrations (Part I), not icons. The -15 and +15 skip buttons are text labels.

| Name | Used for | Style | Stroke |
|---|---|---|---|
| `today` | Tab: Today | line | 1.7 |
| `practice` | Tab: Practice | line | 1.7 |
| `field` | Tab: Field | line | 1.7 |
| `you` | Tab: You | line | 1.7 |
| `close` | Close session, close sheet (drawn at 20 px) | line | 2 |
| `pause` | Pause: session screens (28 px in a 72 round button), Sleep sounds player (round button), playing row (three bars are CSS, not an icon) | filled | 0 |
| `play` | Resume, and Play on the Meditate top card and the player (filled, 28 px; 18 px in the 44 px round button of the top card) | filled | 0 |
| `replay` | Start the session over | line | 1.8 |
| `sound-on` | Guide sound on | line | 1.8 |
| `sound-off` | Sound off (cross on the speaker), shown at 50 % opacity in the Breathe top bar | line | 1.8 |
| `check` | Selected flower dot, done states | line | 2 |
| `chevron-left` | Back | line | 1.8 |
| `chevron-right` | Row opens a screen (You tab) | line | 1.8 |
| `chevron-down` | Opens a menu (language, program) | line | 1.8 |
| `bell` | Reminders (You tab) | line | 1.8 |
| `moon` | Night reminder, sleep programs | line | 1.8 |
| `globe` | Language (You tab) | line | 1.8 |
| `shield` | Account and privacy (You tab) | line | 1.8 |
| `share` | Share a picture of the field (optional) | line | 1.8 |
| `download` | Offline: not saved (Meditate program, top right) | line | 1.8 |
| `download-saving` | Offline: saving. The ring (`.ring`) animates: stroke-dasharray 56, offset turning, 1.2 s linear loop | line | 1.8 |
| `download-done` | Offline: saved (check in a circle) | line | 1.8 |
| `vibrate` | Vibration on (Breathe top bar). Hidden where the Vibration API is missing | line | 1.8 |
| `vibrate-off` | Vibration off (same icon with a slash), shown at 50 % opacity | line | 1.8 |

**Rules**
- Grid: 24 x 24 box, drawn inside a 2 px margin. Round caps and joins. No fills except Pause and Play. Never mix outline and fill in one icon.
- Stroke: 1.7 for the four tab icons, 1.8 for the others, 2 for Close and Check. Scale the stroke with the icon, do not leave it fixed.
- Sizes: 24 default, 20 inside rows and for Close, 28 for Pause and Play. Pause and Play sit inside a 72 round button, Replay and Sound inside 48 round buttons.
- No star icon exists. The old shortcut star was removed with the shortcut idea (Recently used is automatic). Do not add one.
- Off states in the Breathe top bar use 50 % opacity (not the 40 % of disabled).
- Colour: always `currentColor`. Use theme ink when active, soft ink when inactive or secondary. On a primary button use the button text colour. Disabled is 40 % opacity.
- Tap target: at least 48 x 48, even for a 20 px glyph.
- Accessibility: every icon that acts as a button needs an accessible name (for example "Pause", "Close", "Sound on"). Decorative icons next to a text label are hidden from screen readers.
- Use: `<svg width="24" height="24"><use href="#icon-pause"/></svg>` after inlining the sprite once in the page. On iOS and Android convert each symbol to a vector asset (PDF or VectorDrawable).

**Sprite source** (`fieldnote-icons.svg`)

```svg
<svg xmlns="http://www.w3.org/2000/svg" style="display:none">
  <symbol id="icon-today" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><title>today</title><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></symbol>
  <symbol id="icon-practice" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><title>practice</title><circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C10 7 10 4.5 12 3c2 1.5 2 4 0 6.5zM14.5 12c2.5-2 5-2 6.5 0-1.5 2-4 2-6.5 0zM12 14.5c2 2.5 2 5 0 6.5-2-1.5-2-4 0-6.5zM9.5 12c-2.5 2-5 2-6.5 0 1.5-2 4-2 6.5 0z"/></symbol>
  <symbol id="icon-field" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><title>field</title><path d="M3 19h18"/><path d="M7 19v-5M7 14c-2 0-3-1.5-3-3 2 0 3 1 3 3zM7 14c2 0 3-1.5 3-3-2 0-3 1-3 3zM16 19v-8M16 11c-2 0-3-1.5-3-3.5 2 0 3 1.5 3 3.5zM16 11c2 0 3-1.5 3-3.5-2 0-3 1.5-3 3.5z"/></symbol>
  <symbol id="icon-you" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><title>you</title><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/></symbol>
  <symbol id="icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><title>close</title><path d="M6 6l12 12M18 6L6 18"/></symbol>
  <symbol id="icon-pause" viewBox="0 0 24 24" fill="currentColor"><title>pause</title><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></symbol>
  <symbol id="icon-play" viewBox="0 0 24 24" fill="currentColor"><title>play</title><path d="M8 5.5v13l11-6.5z" stroke-linejoin="round"/></symbol>
  <symbol id="icon-replay" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>replay</title><path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v4h4"/></symbol>
  <symbol id="icon-sound-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>sound-on</title><path d="M4 10v4h4l5 4V6L8 10H4z"/><path d="M16.5 9a4 4 0 0 1 0 6"/></symbol>
  <symbol id="icon-sound-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>sound-off</title><path d="M4 10v4h4l5 4V6L8 10H4z"/><path d="M17 9.5l4 5M21 9.5l-4 5"/></symbol>
  <symbol id="icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><title>check</title><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="icon-chevron-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>chevron-left</title><path d="M15 5l-7 7 7 7"/></symbol>
  <symbol id="icon-chevron-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>chevron-right</title><path d="M9 5l7 7-7 7"/></symbol>
  <symbol id="icon-chevron-down" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>chevron-down</title><path d="M5 9l7 7 7-7"/></symbol>
  <symbol id="icon-bell" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>bell</title><path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 1.5h-15L6 17z"/><path d="M10 21a2 2 0 0 0 4 0"/></symbol>
  <symbol id="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>moon</title><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></symbol>
  <symbol id="icon-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>globe</title><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></symbol>
  <symbol id="icon-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>shield</title><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3z"/></symbol>
  <symbol id="icon-share" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>share</title><path d="M12 15V4M8 8l4-4 4 4"/><path d="M5 13v6h14v-6"/></symbol>
  <symbol id="icon-download" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>download</title><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 19.5h14"/></symbol>
  <symbol id="icon-download-saving" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>download-saving</title><circle class="ring" cx="12" cy="12" r="9"/><path d="M12 7.5v8M8.8 12.8l3.2 3.2 3.2-3.2"/></symbol>
  <symbol id="icon-download-done" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>download-done</title><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></symbol>
  <symbol id="icon-vibrate" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>vibrate</title><rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4.5 8v8M19.5 8v8M2 10.5v3M22 10.5v3"/></symbol>
  <symbol id="icon-vibrate-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>vibrate-off</title><rect x="8" y="3" width="8" height="18" rx="2"/><path d="M4.5 8v8M19.5 8v8M2 10.5v3M22 10.5v3"/><path d="M3.5 3.5l17 17"/></symbol>
</svg>
```

---

# Part K: Components and screens

Every component takes its colours from the theme tokens in T1. Sizes are for the 390 x 844 phone.

## K0. Layout rule: nothing is cropped

Heights in this file are the values drawn on the 390 x 844 phone. In the app they are **minimums, never fixed heights**.

1. A card, tile, button or text block that holds text or a button never gets a fixed `height` together with `overflow: hidden`. Use `min-height` and let it grow.
2. Only pictures are clipped (the meadow inside the hero card, the field panel). The text block under a picture is always in normal flow, so a taller picture pushes it down instead of covering it.
3. Pictures that scale with the width (`cqw`) make the card taller on wider screens; the card must follow. Check Home at 390, 430 and 600 wide, in English and Chinese, at all three hours.
4. Fixed-height text boxes are only allowed where two lines are guaranteed (the Home headline slot, the hero title slot), with room for the Chinese line height (Z1.3).
5. Before a screen is done, scroll it and check that every button and the last line of text are fully visible above the tab bar.

## K1. Buttons

| Component | Spec |
|---|---|
| Primary button | Pill, 56 high, radius 28, fill `cta`, text `ctafg` 16 / 500. One per screen. Full width minus the side margin (32 on session screens). |
| Home Begin button | 42 high, radius 22, padding 0 28, fill `cta`, text `ctafg` 15 / 500. Sits inside the hero card. |
| Secondary button | Same size as primary, transparent, 1 px `ink` outline, text `ink`. |
| Surprise me | 52 high, radius 26, 1.5 px `ink` outline, a 20 px poppy head to the left of the label, 16 / 500. |
| Text button | No box, centred, 15 / 500, colour `soft` (Not now, Skip, Choose later). |
| Close | 48 x 48 circle, 1 px `line` border, a 20 px cross (stroke 2), left 24, top 40. |
| Pause | 72 x 72 circle, fill `cta`, 28 px pause glyph in `ctafg`. |
| Skip back and forward | 56 x 56 circle, 1 px `ink` outline, label "-15" and "+15" 15 / 500. |
| Replay and sound | 48 x 48, no fill, 24 px line icon (stroke 1.8). |

## K2. Progress bar

Left and right 32. Track 3 px high, radius 2, colour `track`. Fill is `ink`, same height. Labels 13 px `soft` under the bar with an 8 px gap: elapsed on the left, total on the right (for example 3:20 and 7:00). Fill is linear with time. No handle, no scrubbing, no chapters.

## K3. Tab bar

88 high, background `bg`, 1 px `line` top border, padding 12 12 0. Four equal items: 24 px icon (stroke 1.7) over a 12 px label, 4 px apart. Active item: `ink`, label weight 600. Inactive: `soft`.

## K4. Home screen

- Greeting hand note at top 58 (Caveat 28, `soft`), headline at top 96 (Fraunces 32, two lines, `ink`).
- **Hero card:** left and right 24, top 200, height 364, radius 28, fill `card`. A small meadow of six stemmed flowers and two leaves in the upper 190 px (section 12). Inside, below the flowers: eyebrow (12 px caps) at card y 216, title (28, two lines) at y 240, Begin button at y 310.
- **For later today:** label at top 592, three tiles at top 620.
- **Tiles:** 64 high, radius 16, padding 0 16, name 15 / 500 and a 12 px sub line. Colours alternate `card`, `track`, `ink` (text on `ink` tile is `bg`). Examples: Reflect, Breathe, Sleep (morning); Focus, Reflect, Sleep (noon); Unwind, Breathe, Sleep (night).
- **This week:** a single row at top 708. Label 13 px, then seven 26 px dots with 19 px flower heads. Today is a dashed outline, future days a solid outline. No large field on Home.
- Tab bar at the bottom.

## K5. Session screens (breath and meditation)

Full layouts, sizes and animation are in Part M (sections 2 to 4). Shared frame: close button top left, hand label centred at top 54, sun (60 px, right 38, top 100) or moon (40 px, right 42, top 104) and, at night, five small stars, a hill ellipse at the bottom, the flower, the words, the progress bar and the controls.

## K6. Flower picker (after a session)

- Hand label "session complete" at top 34, title "Choose a flower" (Fraunces 32) at top 76.
- Four **picker tiles** in a 2 x 2 grid starting at top 118, left 24: each 166 x 186, radius 18, fill `card`, flower 124 px high with the name (15 / 500) below, 14 px from the bottom edge. Gaps 8 horizontal, 10 vertical (column pitch 174, row pitch 196). Unselected: 1 px `line` border. Selected: 2 px `ink` border and a 22 px `ink` circle with a check at the top right (10 px inset). The default flower is first and pre-selected.
- Caption at top 512 (14 px, `soft`): session name, length and "four morning flowers".
- Surprise me at top 560, Plant it (primary) at top 640, Not now (text button) at top 716.

## K7. Mood check-in (optional)

Hand label at top 60, title "How are you blooming?" (Fraunces 38 / 1.1) at top 104. Five **mood rows** from top 218, gap 10: each 64 high, radius 14, fill `card`, padding 0 16, a 34 px anemone head in the mood colour, then the mood name (16 / 500) and a 13 px sub line in `soft`. Selected: 2 px `ink` border. Moods: Resting `#B9A98B`, Tender `#5C74B8`, Steady `#6B5BA8`, Bright `#EBA6B6`, Overflowing `#C03C10`. Below, the note "saved to today, never changes your flower" (Caveat 22 / 600, `soft`) at top 640, Continue (primary) at top 690, Skip (text button) at top 762.

## K8. Plant it

Title "Plant it" (Fraunces 32) at top 60. The field panel 342 x 540 at top 104 shows this week's flowers. Tap a spot or drag the new flower; a dashed 68 px ring (2 px, `ink`) shows where it will go. Hand note "tap a spot, or drag the flower" at top 658, Plant here (primary) at top 700, Choose later (text button) at top 772.

## K9. Field (week, month, all time)

Title "Your field" (Fraunces 32) at top 60. **Segmented control** at top 112: frame 1 px `line`, radius 20, padding 2, three 36 high pills with radius 18; the active pill is filled `ink` with `bg` text, 14 / 500. The field panel fills the middle (flower height grows with depth, see section 11). Under it a summary line (Fraunces 26, for example "9 flowers this week") and a legend of three small flowers with counts (mornings, noons, nights). Tab bar below.

## K10. Flower card (bottom sheet)

Tap a flower in the field. The sheet is 380 high at the bottom, radius 28 28 0 0, fill `bg`, 1 px `line` top border and the soft shadow from T3. Top: a 84 x 84 tile (radius 20, fill `card`) with a 64 px flower, next to the date and time (Fraunces 28, for example "Wednesday, 7:42") and the session ("Morning breath · 7 min"). Then a read-only **Mood that day** row. Footer note in the hand font: "saved that day, it stays as it was". Close by tapping the field.

## K11. Splash

Spec in section 13. Shown about one second, then Home. No spinner, no sound.

## K12. Practice: the three levels

Designed on boards E8 to E11. The Practice tab has three levels. Phone layouts only; the wide-screen layout is **not designed yet**. For now centre a 390 px column on wide screens and keep the theme background behind it.

| Level | Screen | Board |
|---|---|---|
| 1 | Practice: Recently used and Practices (Breathe, Meditate, Sleep) | E8 |
| 2 | Breathe (the exercise screen) | E9 |
| 2 | Meditate (program list) | E9 |
| 2 | Sleep (two doors: Falling asleep, Sleep sounds) | E10 |
| 3 | Sleep sounds (list, player, timer sheet) | E10 |
| 3 | Meditate program (length, Voice and music, Start) | E11 |
| 3 | Voice and music (drawer) | E11 |

All three themes (Morning, Noon, Night) are drawn for every screen. The theme follows the clock (F4), as everywhere else.

## K13. Practice, Level 1

- Title "Practice". Two sections, each with a small caps label.
- **Recently used.** Top section. The last 3 **different** sessions, newest first, as 3 tiles. Fully automatic: no stars, no pinning, nothing for the user to manage. Tapping a tile starts that session with its last length and choices. When nothing has been used yet the whole section is hidden and the three cards below grow taller.
- **Practices.** Three cards: Breathe, Meditate, Sleep. Each card shows a **flower** instead of an icon, growing from the bottom edge of the card. The flower follows the hour (index 0, 1, 2 = Breathe, Meditate, Sleep):

| Hour | Breathe | Meditate | Sleep |
|---|---|---|---|
| Morning | Sweet pea | Scabious | Hollyhock |
| Noon | Poppy | Cornflower | Anemone |
| Night | Iris | Lavender | Moon lily |

| Card | Description (EN) |
|---|---|
| Breathe | 5 breathing exercises |
| Meditate | 5 guided programs |
| Sleep | Falling asleep, or sounds |


## K14. Breathe (Level 2)

- Top bar: back arrow on the left. On the right two icon buttons: **sound** (`sound-on` / `sound-off`) and **vibration** (`vibrate` / `vibrate-off`). Off state: the icon is dimmed to 50 % and carries a cross (sound) or a slash (vibration). The vibration button is **hidden** where the Vibration API is not supported (all iPhone browsers).
- Title "Breathe". Under it the hour's flower on a short stem (Sweet pea / Poppy / Iris).
- **Exercise pills**, one row, swipe sideways. The selected pill is filled `ink`. The next pill peeks at the right edge on purpose (clipped, not a bug).
- Pattern line and purpose line under the pills (table below), one line each.
- **Length chips:** 1, 3, 5, 10 min. One selected.
- **Start** (primary button) fixed at the bottom, above the safe area. No tab bar on this screen.
- Opens with the last exercise and length used. First time: **Slow breath, 3 min**.

| Exercise | Pattern line | Purpose line |
|---|---|---|
| Slow breath (default) | Breathe in for 6, out for 6. | The Fieldnote rhythm, one steady wave. |
| Calming | Breathe in for 4, out for 6. | A longer breath out helps you settle. |
| Box | In 4, hold 4, out 4, hold 4. | For focus, and before a stressful moment. |
| 4-7-8 | In 4, hold 7, out 8. | Good before sleep. |
| Coherent | In 5½ seconds, out 5½ seconds. | An even, pleasant rhythm. |

The timings drive the breathing animation in Part M (section 3).

## K15. Meditate, Level 2 (program list)

- Back arrow, title "Meditate", sub line "Guided programs, or sit in silence."
- **Top card** (suggested for the hour): fill `hill`, 120 high at top 188, radius 24, a leaf shape as decoration at the right, title in Fraunces 26 on **one line**, a 44 px round play button. **No eyebrow text** (the "Good for now" title was removed on purpose). The card follows the hour:

| Hour | Title | Line |
|---|---|---|
| Morning | Focus and morning start | Begin the day clear and present |
| Noon | Calm and stress release | Let go of tension, bit by bit |
| Night | Body scan | Rest your attention from feet to head |

  Play on this card starts the program **directly** at the last length used for that program (first time 10 min, **to confirm**). Tapping the card body (not the play button) opens that program's Level 3. The same program also stays in the list below.
- Label "Programs" on the left, "5 to 20 min each" on the right (top 330).
- **Five equal rows** (62 high, gap 8, from top 358, same card style, no star, no sorting). Silent timer is a normal row, not a special card. Each row: a 44 px flower **head** (see K22), name, one line, chevron-right.

| Row | Line | Morning | Noon | Night |
|---|---|---|---|---|
| Turning gently | Gentle attention for late pregnancy | Sweet pea | Poppy | Iris |
| Priming and manifesting | Picture what you want, feel it now | Scabious | Cornflower | Moon lily |
| Body scan | Rest your attention from feet to head | Lily | Anemone | Scabious |
| Focus and morning start | Begin the day clear and present | Poppy | Scabious | Anemone |
| Silent timer | Sit in silence, at your own length | Iris | Lily | Cornflower |

- Tap a row to open its Level 3 (K18). Tab bar stays visible.

## K16. Sleep, Level 2

Title "Sleep", sub line "Wind down, or just sound." Two large doors (cards):

| Door | Tag | Line | Opens |
|---|---|---|---|
| Falling asleep | Guided · 5 to 20 min | Let the day go and sink slowly into deep sleep. | The program screen (K18) with eyebrow "Sleep" and lengths 5, 10, 15, 20 min. **Not drawn yet.** |
| Sleep sounds | Sound only | Choose a sound, put the phone down. It switches off by itself. | The sound list (K17) |

## K17. Sleep sounds (Level 3)

- Title "Sleep sounds", line "Pick one, then put the phone down." A two-way switch **Nature | Music**. Under it one list of rows (62 high, flower head on the left, name, one line).
- **Nature:** Rain "Soft rain on the roof", Sea "Waves coming and going", Wind "Wind in the trees", Brown noise "A deep, even noise".
- **Music:** Tibetan bowls "Singing bowls and a distant gong", Mantra "Om in deep voices", Soft piano "Slow chords and space", Garden "Gentle kalimba and marimba".
- **Row states:** default; pressed (card darkens slightly); **playing** (2 px `ink` outline and three small animated bars at the right); **paused** (outline stays, bars frozen low).
- **Tab bar is hidden** on this screen. At the bottom sits the **player**, 132 high: sound name, a status line ("Paused" or a line about the sound), a round pause/play button, a chip "Timer · 30 min", and the small note "Plays with the screen off". **No volume slider** (the device volume is used). No tip text.
- **Nothing playing:** the player is not shown; a one-line hint sits at the bottom ("Choose a sound. It switches off by itself.").
- **Timer chip** opens the Sleep timer sheet (K19): title "Sleep timer", line "The sound fades out when the time is up.", chips 15 min, 30 min (default), 1 hour, No limit.
- Going back: **open decision**. Suggested: the sound keeps playing and the player stays reachable from the Sleep door.

## K18. Meditate program, Level 3 (and Voice and music)

Example: Body scan. Same layout for every program and for Falling asleep.

- Top bar: back arrow left; **offline icon** right (K18.1).
- Eyebrow "Meditate" (or "Sleep"), title (Fraunces), one line, e.g. "A slow journey of attention from the feet to the head."
- The program's flower **head**, large (150 px). It is the head used in the list row (K15 table): Body scan = Anemone (morning), Lily (noon), Scabious (night).
- Label "Length", chips **5 / 10 / 15 / 20 min**, one selected (default 10 min the first time, **to confirm**).
- One row **Voice and music**, value "Female voice · Tibetan bowls", chevron-right. Opens the drawer (K19).
- Line: "Headphones help. It also works with the screen off."
- **Start** (primary) fixed at the bottom. No tab bar.

**Drawer "Voice and music"**
- Section **Voice**: two chips, Female voice / Male voice.
- Section **Background music**: rows with a flower head, name and line: Tibetan bowls (default), Mantra, Soft piano, Garden, and **No music** ("Just the voice and the silence") with an empty dashed circle instead of a head.
- A **Done** button closes the drawer. Choices apply at once; Done only closes.

**Not every program has every voice.** Program content (text, lengths, voices) is supplied per program; the screen must show only the lengths and voices that exist for the chosen program.

### K18.1 Offline icon states

| State | Icon | Meaning |
|---|---|---|
| Not saved | `download` (arrow into tray) | Tap to save this program for offline use |
| Saving | ring around the arrow, ring animates | Downloading |
| Saved | `check` in a circle | Available offline |

A saved file belongs to one combination of length + voice + music. Changing any of the three returns the icon to **Not saved**. Offline saving in a browser needs a PWA with a service worker and cache storage; see K24.

## K19. Sheet component (drawer) for the web

One shared **Sheet** component for Voice and music and the Sleep timer. Use Vaul, Radix Dialog or a native `<dialog>`.

| Aspect | Rule |
|---|---|
| Phone | Slides up from the bottom, grab handle on top, background dimmed (black at 40 %) |
| Wide screen | Not designed yet. For now a centred panel of about 390 px |
| Close | Esc, tap on the dim area, swipe down, and the **phone back button** (back closes the sheet, it must not leave the screen) |
| Focus | Moves into the sheet on open, returns to the opener on close, Tab stays inside the sheet |
| Safe area | Bottom padding `env(safe-area-inset-bottom)` |
| Motion | Slide up about 250 ms (ease out). When reduced motion is on: fade only |
| Scroll | The page behind does not scroll. If the content is taller, it scrolls inside the sheet |
| Roles | `role="dialog"`, `aria-modal="true"`, labelled by the sheet title |

## K20. Remembered choices

| Choice | Scope | Default (first time) |
|---|---|---|
| Voice | One global choice for all programs | Female voice (to confirm) |
| Background music | One global choice for all programs | Tibetan bowls (to confirm) |
| Length | Remembered **per program** | 10 min (to confirm) |
| Breathe exercise and length | Last used | Slow breath, 3 min |
| Sleep timer | Remembered | 30 min (options 15 min, 30 min, 1 hour, No limit) |
| Sleep sound | Last used (selected, not auto-played) | none |

- Saved **when the session starts**, not when the drawer closes.
- Stored in the account so it follows the user across devices. Without an account, use browser storage as a fallback.
- If a stored voice or sound is no longer available, fall back to the default and let the **Voice and music row show what will really play**.
- Offline copies: see K18.1.

## K21. Audio fade rules

The audio files already exist in the app. These rules only add fades. All fades use an **eased** curve (for example equal-power or ease-in-out), never linear.

**Meditate (guided voice + music)**

| Moment | Rule |
|---|---|
| Start | Music fades in over 3 s. The voice starts about 3 s later, without a fade |
| End | Music fades out over 10 s and finishes exactly at the session end (confirm) |
| Pause | Everything fades out over 0.3 s. Resume fades in over 0.3 s |
| Skip -15 / +15 | Music keeps looping. The voice jumps, with a 0.3 s crossfade |
| Close with X | Everything fades out over 1 s, then stops |

**Sleep sounds**

| Moment | Rule |
|---|---|
| Start | Fade in over 2 s |
| Switch sound | Simultaneous crossfade, 2 s |
| Pause / resume | 0.5 s |
| Timer ends | Fade out over 20 s, then stop (confirm) |
| No limit | No fade. Plays until the user stops it |

**All audio**
- Interruptions (phone call, another app): pause with a 0.3 s fade. **Do not resume by itself.**
- If a loop file is not seamless, add a 1.5 s crossfade at the loop point.
- The music level under the voice is not changed here: keep the app's current level.

## K22. Flower head icon

A small illustration, not a line icon. Only the **head** of a flower: no stem, no leaves, **no round background or edge**. Used in Practice list rows (44 px), Sleep sounds and Voice and music rows (44 px) and large on Level 3 (150 px).

- Drawn from the flower symbols in Part I, cropped to the head: `<svg viewBox="0 0 100 100"><use href="#sym-<flower>"/></svg>`. Colours are CSS variables on the element (`--p` petal, `--p2` second petal where there is one, `--c` centre).
- Colours per flower and hour:

| Hour | Flower | `--p` | `--p2` | `--c` |
|---|---|---|---|---|
| Morning | Sweet pea | #EE9A1A | | #D4561A |
| Morning | Scabious | #F7D774 | | #E56F2C |
| Morning | Lily | #F8C25A | | #E56F2C |
| Morning | Poppy | #F29A2E | | #D4561A |
| Morning | Iris | #C9742A | #E0A040 | #EBD27A |
| Noon | Poppy | #C03C10 | | #E6C85C |
| Noon | Cornflower | #5C74B8 | | #E6C85C |
| Noon | Anemone | #FFFFFF | | #2B3224 |
| Noon | Scabious | #8FA9E0 | | #E6C85C |
| Noon | Lily | #E8A58A | | #C03C10 |
| Night | Iris | #6B5BA8 | #8A7AC8 | #EBD27A |
| Night | Moon lily | #E8E4FA | | #EBD27A |
| Night | Scabious | #A9B1E3 | | #EBD27A |
| Night | Anemone | #F5F2EA | | #EBD27A |
| Night | Cornflower | #8A7AC8 | | #EBD27A |

## K23. Open decisions (Practice)

| # | Question | Suggestion |
|---|---|---|
| 1 | First-time defaults: 10 min, Female voice, Tibetan bowls | Confirm |
| 2 | Going back from the sound list: does the sound keep playing? | Yes |
| 3 | Fade at end of timer (20 s) and end of meditation (10 s) | Use the numbers in K21 |
| 4 | Silent timer screen (not drawn) | Use K18 with length chips and no voice or music |
| 5 | Falling asleep Level 3 (not drawn) | Use K18, eyebrow "Sleep", lengths 5, 10, 15, 20 |
| 6 | Program content: exact text, lengths and voices for programs other than Body scan | To be supplied |
| 7 | Breathe card text | Decided: "5 breathing exercises" |
| 8 | Wide-screen layout | Not designed; centre a 390 px column |

## K24. Web notes for developers

- **Plays with the screen off, switches off by itself, offline saving:** limited in mobile browsers, most of all iPhone Safari. Check what a PWA can do on each platform before promising it in the UI. Use the Media Session API for lock-screen controls and keep the audio element alive when the screen locks.
- **Vibration API:** not supported on iPhone browsers. The vibration button is hidden when `navigator.vibrate` is missing.
- **Back button:** a sheet or a Level 3 screen must push a history entry, so back closes it.
- **Reduced motion:** the playing bars freeze at a low height; the sheet fades instead of sliding.

---

# Part M: Motion (breath and meditation animation)

Everything in this part comes from the animation spec. Sections 1 to 8.


## 1. Principles

1. One flower, one calm motion. There is no confetti, no pulsing, and no extra loops.
2. Breath = a loop that follows the breathing rhythm. Meditation = a slow opening that never loops.
3. The flower is the timer you feel. The thin bar is the timer you read.
4. Everything is quiet: ease-in-out curves, no overshoot, no bounce.

---

## 2. Two screens, same frame

Both screens share these elements (Designed):

| Element | Size and position (390 x 844) |
|---|---|
| Close button | 48 x 48 circle, left 24, top 40, 1px border in the theme line colour |
| Hand label (e.g. "morning breath") | centred, top 54, Caveat 600, 28, soft ink |
| Ground | theme background. A sun (60 x 60, right 38, top 100) in morning and noon; a small moon (40 x 40, right 42, top 104) and 5 tiny stars at night. Static. |
| Hill | large ellipse at the bottom in the theme hill colour. Static. |

Theme tokens (ink on ground): Morning ground `#F9D88A`, ink `#3A2336`, soft `#5A2A45`, track `#E6BC62`, button `#3A2336`. Noon ground `#BCCEAE`, ink `#2B3224`, soft `#3F5230`, track `#9DB38F`, button `#B8401C`. Night ground `#26293A`, ink `#F5F2EA`, soft `#A9B1E3`, track `#3C4058`, button `#A9B1E3` (text `#26293A`).

---

## 3. Breath exercise

### 3.1 Layout (Designed)

| Element | Size and position |
|---|---|
| Flower | centred on x = 195. Poppy 300 x 300, top 180. Iris 290 x 290, top 173. Sweet pea 240 wide x 380 tall, top 151. |
| Instruction | centred, top 560. Fraunces Light 44, ink. Text: "Breathe in" / "Breathe out". |
| Sub line | under the instruction, 6 px gap, 16, soft ink. Morning "four slow counts"; Noon "steady, open breaths"; Night "long, slow exhales". |
| Time bar | left 32, right 32, top 696. Track 3 high, radius 2, theme track colour. Fill is ink, same height. Labels 13, soft ink, 8 px under the track: elapsed on the left, total on the right (e.g. 3:20 / 7:00). |
| Replay, Sound | 48 x 48 icon buttons at left 70 and left 272, top 762. Stroke icons 24 x 24, stroke 1.8, round caps. |
| Pause | 72 x 72 circle, left 159, top 750, filled with the theme button colour. |

### 3.2 The breathing loop (Designed)

- The flower scales between **0.84** (breathed out) and **1.05** (breathed in) of its drawn size. Poppy: 252 px to 315 px.
- One inhale takes **6 s**, one exhale takes **6 s**, so a full breath is 12 s. Easing: `ease-in-out` (`cubic-bezier(0.42, 0, 0.58, 1)`), the same for both directions.
- The loop runs forever until the session ends. It starts at 0.84 and begins with an inhale.
- **Transform origin:** centre (50% 50%) for poppy and iris. For the sweet pea use the **bottom centre** (50% 100%) so the stem stays planted and only the bloom grows.
- Animate only `transform: scale()`. Do not animate size, position or the filter.

```css
@keyframes breathe { from { transform: scale(0.84); } to { transform: scale(1.05); } }
.flower        { animation: breathe 6s cubic-bezier(.42,0,.58,1) infinite alternate; transform-origin: 50% 50%; }
.flower.stemmed{ transform-origin: 50% 100%; }          /* sweet pea */
@media (prefers-reduced-motion: reduce) { .flower { animation: none; } }
```

Native equivalents: a repeating, auto-reversing animation on scale (iOS `Animation.easeInOut(duration: 6).repeatForever(autoreverses: true)`; Android `ValueAnimator` with `REVERSE` repeat mode).

### 3.3 Words, counts and time

- Swap "Breathe in" and "Breathe out" exactly when the direction changes (every 6 s). Cross-fade the text over 300 ms. Do not move it.
- The sub line is fixed for the whole exercise.
- The bar fill grows **linearly** from 0 to 100% over the session length. Update it once per second. Elapsed time uses tabular numerals so it does not jitter.
- Proposed: the breath pattern is a parameter `[inhale, hold, exhale]`, default `[6, 0, 6]`. Later, Night can use a longer exhale (for example `[5, 0, 7]`) to match "long, slow exhales". Keep the 0.84 to 1.05 range.

### 3.4 Controls

- **Pause:** freezes the flower at its current scale (pause the animation, do not reset it). The button changes to a play triangle. The bar stops. The label keeps its current word.
- **Replay:** restarts from 0:00 at scale 0.84. Ask nothing.
- **Sound:** toggles the guide sound. It has no visual effect on the flower.
- **Close:** ends the session without planting anything. No message.

### 3.5 Finish (Proposed)

When the bar reaches 100%, let the current motion finish, then ease the flower to scale 1.0 over 1.2 s, hold for 0.6 s, and cross-fade (400 ms) to the "Choose a flower" screen.

---

## 4. Meditation (20 min and longer)

### 4.1 Layout (Designed)

| Element | Size and position |
|---|---|
| Flower | smaller than the breath flower, centred on x = 195. Poppy 210 x 210, top 145. Iris 210 x 210, top 147. Sweet pea 150 wide x 238 tall, top 138. |
| Title | centred, top 470. Fraunces Light 40. Examples: "Body scan", "Midday reset", "Sleep wind-down". |
| Sub line | 16, soft ink, 6 px under the title, e.g. "20 min guided". |
| Time bar | same as the breath bar, but top 600. |
| Skip back / forward | 56 x 56 circle buttons, outlined, text "-15" and "+15" (seconds), at left 70 and left 264, top 690. |
| Pause | 72 x 72 circle at left 159, top 682. |

There is no scrubber, no chapter dots and no text around the bar. The bar is only a progress line.

### 4.2 The opening (Designed)

- The flower **does not breathe**. It opens in **five calm stages** over the full length of the session and stays still in between.
- Each change between stages takes **1.2 s** with ease-in-out. After it, the flower is completely still until the next stage.

| Stage | Name | Openness `o` | Begins at |
|---|---|---|---|
| 1 | bud | 0.12 | 0% (start) |
| 2 | waking | 0.40 | 25% of the session |
| 3 | half | 0.70 | 50% |
| 4 | opening | 0.90 | 75% |
| 5 | bloom | 1.00 | 100% (at the end) |

The boards show the five stages but not their start times. The percentages above are **Proposed** and work for any length. For a 20 min session the steps happen at 5, 10 and 15 min, and the full bloom comes at the end.

### 4.3 How `o` changes each flower

- **Poppy** (5 petals, drawn around the centre): petal distance from the centre `d = 23 * (0.26 + 0.74 * o)`; petal width `rx = 13 + 10 * o`; petal height `ry = 26` (viewBox 100 x 100). When `o > 0.5` the yellow centre appears with radius `13 * t` and the inner dot with radius `5 * t`, where `t = (o - 0.5) * 2`.
- **Sweet pea:** scale the bloom by `0.55 + 0.45 * o` around the point (60, 92) of its 120 x 190 viewBox. The stem and leaf stay fixed.
- **Iris:** scale the whole head by `0.5 + 0.5 * o` around (50, 54) of its 100 x 100 viewBox.

**Two ways to build it. Pick one:**
1. Pre-render the five stages as five images (or five vector states) and cross-fade between them for 1.2 s. This is the simplest, and the most stable for performance.
2. Animate `o` between stage values with the formulas above. This gives a smooth morph and needs a redraw each frame.

### 4.4 Controls

- **Pause:** the flower stays exactly where it is. The bar and the clock stop. Button becomes a play triangle.
- **-15 / +15:** move the clock by 15 s (clamped between 0 and the total). If this crosses a stage boundary, animate once to the new stage over 1.2 s. Never step through the stages in between.
- **Close:** ends the session; nothing is planted.

### 4.5 Finish (Proposed)

At 100% the flower reaches bloom (stage 5, 1.2 s). Hold 1 s, then cross-fade (400 ms) to "Choose a flower".

---

## 5. Reduced motion and accessibility

- Designed: with "reduce motion" on, **everything stops**. The flower shows a still frame (breath: scale 1.0; meditation: the current stage). The time bar still moves.
- Proposed: in meditation, stage changes become a 300 ms cross-fade instead of a scale or morph. In breath, "Breathe in / Breathe out" still alternates every 6 s, so people can follow the rhythm by reading.
- Every flower image has a label (for example "Poppy"). The pause, replay, sound and skip buttons need accessible names and are at least 48 x 48.
- Contrast: ink on ground is 10.3:1 (morning), 7.9:1 (noon), 12.9:1 (night). Soft ink is at least 5.1:1.

---

## 6. Flower look (so it matches the design)

- Flat fill, no outline. The edge is slightly wobbled by a displacement filter (turbulence base frequency 0.045, 2 octaves, seed 4, displacement scale 4). This filter is **static**: apply it once and never animate it.
- To keep the animation smooth, draw the flower once, cache it as a bitmap or layer, and animate only that layer's transform.
- Colours: poppy petals `#C03C10` with centre `#E6C85C`; sweet pea `#EE9A1A` with `#D4561A`; iris `#6B5BA8` and `#8A7AC8` with `#EBD27A`. Stems and leaves: `#5E8C5A` (sweet pea).

---

## 7. Per-hour summary

| | Morning | Noon | Night |
|---|---|---|---|
| Breath flower | Sweet pea 240 x 380, bottom origin | Poppy 300, centre origin | Iris 290, centre origin |
| Meditation flower | Sweet pea 150 x 238 | Poppy 210 | Iris 210 |
| Breath sub line | four slow counts | steady, open breaths | long, slow exhales |
| Sample meditation | Body scan, 20 min | Midday reset, 20 min | Sleep wind-down, 30 min |
| Breath loop | 6 s in, 6 s out | 6 s in, 6 s out | 6 s in, 6 s out (Proposed: longer exhale later) |

Which hour's theme is used is decided by the clock when the session starts, using Morning 6:00 to 11:00, Noon 11:00 to 17:00, Night 17:00 to 6:00. The theme stays the same for the whole session, even if the time crosses a boundary.

---

## 8. Still to confirm

1. The meditation stage start times (25 / 50 / 75 / 100%).
2. Whether Night should have a longer exhale.
3. The finish transition (hold time and cross-fade).
4. Cross-fade vs morph for the stages (section 4.3).



---

# Part I: Illustration, flowers, app icon and assets

Sections 9 to 17. The app icon is **concept A** (section 14).



## 9. Visual rule: illustration only

- The app has **no photographs**. Every picture is a flat, painted-style vector illustration of flowers, leaves and ground.
- The mood board photos and paintings (Cedric Morris style references) are for inspiration only. Do not ship them or trace them.
- Style: flat fill, **no outline**, slightly wobbled edges, one small contrasting colour for each flower centre, no gradients, no shadows (the only shadow is the soft one under the bottom sheet). Colours come from the theme (section 2) and the flower table in 10.2.
- Draw at least at 2x. Keep the vector as the source file and export bitmaps only where the platform needs them.

## 10. The flower set

### 10.1 Twelve plantable flowers (four per time of day)

| Time of day | 1 (default) | 2 | 3 | 4 |
|---|---|---|---|---|
| Morning | Sweet pea | Scabious | Hollyhock | Lily |
| Noon | Poppy | Cornflower | Anemone | Hollyhock |
| Night | Iris | Lavender | Moon lily | Scabious |

The first flower of each hour is its **default**: it appears on Home, on the splash screen, in the app icon and as the session flower. Morning and night reuse some shapes in different colours (see 10.2).

### 10.2 Colours per flower (CSS variables on the symbol)

`--p` petal, `--p2` second petal tone (iris only), `--c` centre, `--s` stem/leaf (hollyhock, lavender).

| Flower | Shape (symbol) | Colours | Stem and leaf |
|---|---|---|---|
| Poppy | `poppy` | p `#C03C10`, c `#E6C85C` | `#5E6F4F` |
| Cornflower | `corn` | p `#5C74B8`, c `#E6C85C` | `#5E6F4F` |
| Anemone | `anem` | p `#FFFFFF`, c `#2B3224` | `#5E6F4F` |
| Hollyhock (noon) | `holly` | p `#F3C9A0`, c `#E6C85C`, s `#5E6F4F` | built in |
| Sweet pea | `sweet` | p `#EE9A1A`, c `#D4561A` | `#5E8C5A` |
| Scabious (morning) | `scab` | p `#F7D774`, c `#E56F2C` | `#5E8C5A` |
| Hollyhock (morning) | `holly` | p `#F29A2E`, c `#FBE08A`, s `#5E8C5A` | built in |
| Lily (morning) | `lily` | p `#F8C25A`, c `#E56F2C` | `#5E8C5A` |
| Iris | `iris` | p `#6B5BA8`, p2 `#8A7AC8`, c `#EBD27A` | `#7C9A78` |
| Lavender | `lav` | p `#8A7AC8`, s `#7C9A78` | built in |
| Moon lily | `lily` | p `#E8E4FA`, c `#EBD27A` | `#7C9A78` |
| Scabious (night) | `scab` | p `#A9B1E3`, c `#EBD27A` | `#7C9A78` |

### 10.3 Anatomy and canvases

- Most heads (`poppy`, `sweet`, `iris`, `corn`, `anem`, `scab`, `lily`, `bud`, `leaf`) are drawn in a **100 x 100** viewBox, centred at (50, 50). Lavender is **60 x 160**. Hollyhock is **60 x 200**.
- **Stemmed flower** (used in the field, the Home card and the splash): a **100 x 160** canvas. The head sits at x 8, y 2, size 84 x 84. Stem path `M50 158 C 48 130, 52 100, 50 62`, width 3.5, round caps. One leaf `M50 128 C 36 126, 26 116, 24 104 C 38 106, 48 114, 50 128 Z`. Width = 0.62 x height.
- **Sweet pea hero** (session screen): viewBox **120 x 190** (ratio 1 : 1.58). Head 108 x 108 at x 6, y -4. Stem from (60, 188) to (60, 90). Leaf near the base.
- The wobble filter (section 6) applies to every petal group.

## 11. Size guide for each use

| Use | Size | Notes |
|---|---|---|
| Breath flower | poppy 300, iris 290, sweet pea 240 x 380 | animated, see section 3 |
| Meditation flower | poppy 210, iris 210, sweet pea 150 x 238 | five opening stages |
| Home hero card (342 x 364, radius 28) | six flowers, heights 184, 172, 146, 134, 114, 100 | see 12 |
| Splash | five flowers, heights 290, 250, 200, 190, 170 | see 13 |
| Flower option card (picker) | card 166 x 186, flower height 124 | 2 x 2 grid, gap 8 |
| Field, week and month | flower height `(0.28 + 0.36 * y) * 0.42 * field_height`, so lower flowers are bigger (depth). For 14 or more flowers multiply by 0.72 | flowers sorted by y, back to front; stems start slightly below y |
| Small flower icon (week row, planted dots, tab chips) | 19, 28, 32, 52, 64 | use the head symbol only, no stem |
| Mood icon | 30 to 34 | anemone head in the mood colour |
| Flower card (bottom sheet) | tile 84 x 84, radius 20, flower 64 | |

## 12. Home hero card illustration

Card 342 x 364, radius 28, background = theme `card`. In the upper part (about 190 px) paint a small meadow:

- Six stemmed flowers, base line at y = 190, drawn big to small and tilted: heights 184, 146, 172, 134, 114, 100 at x = 112, 212, 284, 40, 334, 168, rotations -4, 5, -7, 6, 8, -10 degrees (rotate around the bottom centre). Flowers 4 and 5 are cropped by the card edge on purpose.
- Two big leaves in the theme green, 80 x 50 viewBox: one left (scale 1.5, rotate -18, at x -10, y 122), one right (scale 1.3, rotate 200, at x 262, y 132). A lighter vein line at 50% opacity.
- Text sits below the picture, inside the card (card top is y = 200 on the screen): label at card y = 216 (DM Sans 500, 12, uppercase, tracking 0.1em), title at y = 240 (Fraunces Light 28, two lines, line height 1.1), Begin button at y = 310 (42 high, 0 28 padding, fully rounded, 15 medium).
- In the current design there is **no hill strip** under the flowers; the stems simply end at y = 190 inside the card. (An earlier version had one; it was removed.)
- The flowers used are the four of the current time of day, with the default one largest.

## 13. Splash illustration (390 x 844)

- Ground: theme background. Sun or moon as in section 2.
- Centre: the default flower head (64 x 64), then the word **Fieldnote** (Fraunces Light 56, tracking -0.025em), then a hand note "a field of quiet days" (Caveat 600, 26, soft ink). Block centred, top 250.
- Meadow at the bottom: five stemmed flowers on a base line at y = 770, drawn tall to short, with tilts 5, -5, -2, 5, 9 degrees (rotate around the bottom centre). A theme hill ellipse (510 x 300, left -60, top 716) sits in front and hides the stems.

| Flower | Height | Centre x | Tilt | Morning | Noon | Night |
|---|---|---|---|---|---|---|
| 1 | 290 | 285 | 5 | Scabious | Cornflower | Lavender |
| 2 | 250 | 120 | -5 | Sweet pea | Poppy | Iris |
| 3 | 200 | 205 | -2 | Hollyhock | Anemone | Moon lily |
| 4 | 190 | 45 | 5 | Lily | Hollyhock | Scabious |
| 5 | 170 | 345 | 9 | Sweet pea | Poppy | Iris |

Width is 0.62 x height for the stemmed flowers (60 / 200 x height for hollyhock, 60 / 160 x height for lavender).
- Shown about one second. No spinner. Sound stays off.

## 14. App icon

- **Chosen concept A: the hour's flower on the hour's ground.** On a 100 x 100 canvas the default flower head is drawn at x 10, y 8, 80 x 80 (80% of the canvas), centred, no outline, no extra shapes, no page and no ruled lines. Background = the theme ground for the hour (morning `#F9D88A`, noon `#BCCEAE`, night `#26293A`).
- Flower per icon: sweet pea (morning), poppy (noon), iris (night). Colours come from section 10.2.
- **iOS:** deliver a square **1024 x 1024 PNG, no transparency and no rounded corners**. The system adds the mask (corner radius is about 22.4% of the width). Three alternate icons (morning, noon, night); the morning icon is the default. Changing the icon needs the alternate-icons setting, and iOS shows a confirmation when it changes.
- **Android:** adaptive icon with a **108 x 108 dp** canvas. Keep the flower inside the central **66 x 66 dp** safe zone. Background layer = flat ground colour, foreground layer = the flower. Also supply a monochrome layer (the flower silhouette in one colour) for themed icons.
- It must stay readable at 32 to 40 px: the flower is the whole icon, so nothing needs to disappear at small sizes.
- Concepts B (a flower pressed on a notebook page) and C (three flowers on a hill) were drawn on the E6 board and **not chosen**. Do not build them.
- Reference SVG (morning). Swap the symbol and the colour variables for noon and night:

```html
<svg viewBox="0 0 100 100" width="1024" height="1024">
  <rect width="100" height="100" fill="#F9D88A"/>
  <g style="--p:#EE9A1A;--c:#D4561A">
    <use href="#sweet" x="10" y="8" width="80" height="80"/>
  </g>
</svg>
```

## 15. Wordmark

- Text: **Fieldnote**, one word, capital F. Font Fraunces Light (300), tracking -0.025em, line height 1.
- Lockup: default flower head to the left (about 1.1 x cap height) with a gap of 12 to 14 px, or stacked above the word (flower 64, gap 14).
- Clear space = one flower width on all sides. Colours: theme ink on the theme ground, or `#26293A` on paper `#ECE5D3`.
- Never write FieldNote or field note.

## 16. Asset list and file rules

| Asset | Source | Export |
|---|---|---|
| 12 flower heads and stemmed versions | SVG | keep as vector in the app; bitmap fallback at 1x, 2x, 3x |
| Meditation stage frames: 3 hero flowers x 5 stages = 15 | SVG states | optional PNG at 2x and 3x if you pre-render (section 4.3, option 1). Names: `med_poppy_1.png` to `med_poppy_5.png`, `med_sweetpea_1..5`, `med_iris_1..5` |
| Breath flowers (3) | SVG | SVG, or PNG at the sizes in section 11 |
| Leaf, hill, sun, moon, stars | SVG | SVG |
| Home hero meadow x 3 hours | SVG scene | SVG (or PNG 684 x 380 at 2x) |
| Splash meadow x 3 hours | SVG scene | SVG, full width |
| App icons x 3 hours | SVG | iOS 1024 PNG; Android adaptive layers |
| Wordmark (colour, on dark, mono) | SVG | SVG |

- File names: lowercase, words joined with underscores, no spaces (for example `flower_poppy_head.svg`, `meadow_home_noon.svg`).
- Every illustration needs alternative text where it carries meaning ("Poppy", "Your field this week"). Pure decoration gets an empty alternative.
- Keep all colours as variables or theme tokens, not hard-coded, so one drawing works for three times of day where the shape is the same.
- Empty or loading states use the same hill and a single small flower. There are no stock illustrations or photos anywhere.

## 17. Still to confirm (illustration)

1. Final shapes for lavender, hollyhock and moon lily at the large breath sizes. They are drawn small so far.
2. Whether the app draws the meadow in code from the stem and leaf parts, or ships it as one SVG per hour.
3. Alternate icons: confirm that both stores allow the changing icon for this app.



---

# Part Z: Simplified Chinese (zh-Hans)

Typography, tone of voice and wording for the Chinese language option. The app has a language switch, so Chinese uses the same layouts, boxes, colours and animation as English. Only fonts, type sizes and strings change. Chinese copy is a **draft for native review**. Section ids start with Z so they do not clash with the numbered sections above.


## Z1. Typography

### Z1.1 Principle

Keep the brand look. Latin letters and digits stay in Fraunces / DM Sans / Caveat (so "Fieldnote", "7 min" and "3:20" look the same in every language). Chinese characters fall back to the next font in the stack.

| Role | Latin (existing) | Chinese (new) | Why |
|---|---|---|---|
| Display, titles | Fraunces Light | **Noto Serif SC** Light (300) | Calm Song-style serif, 8 weights, Light matches Fraunces Light. OFL. |
| Body, buttons, labels | DM Sans | **Noto Sans SC** Regular 400 / Medium 500. On phones use the system font: PingFang SC (iOS), HarmonyOS Sans SC / Noto Sans CJK SC (Android) | Clean, neutral. System font avoids bundling a huge file. |
| Hand notes | Caveat | **Jason Handwriting 7** (清松手寫體7, by Yu Ching Sung; OFL, free commercial use) | Upright, slim, rounded pen handwriting; closest to Caveat's casual notebook tone. Covers every Chinese character in the app strings (incl. 鸢), plus Latin letters. Fallback: Xiaolai 小赖字体, then LXGW WenKai, then Kaiti SC (iOS). |

### Z1.2 Font stacks

```css
:lang(zh-Hans) {
  --font-display: "Fraunces", "Noto Serif SC", "Songti SC", "Source Han Serif SC", serif;
  --font-body:    "DM Sans", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --font-hand:    "Caveat", "JasonHandwriting7", "Xiaolai SC", "LXGW WenKai", "Kaiti SC", "KaiTi", cursive;
}
```

Latin font first, so digits and Latin letters keep the brand look; only Chinese glyphs use the fallback. Set `lang="zh-Hans"` on the root so the mainland glyph forms are chosen.


### Z1.2b Hand-note font rules (decided)

1. **Main hand font: Jason Handwriting 7** (file `JasonHandwriting7.ttf`, from https://github.com/jasonhandwriting/JasonHandwriting, SIL OFL, commercial use free). Use it for greetings, mood captions and short notes only: never for body text, buttons or flower names in lists.
2. **Size:** 30 / 40 minimum 28. Ink colour from the theme (high contrast). Tracking 0. The strokes are thin, so never go smaller.
3. **Special line only: Beibei 贝贝氛围手写体** (brush-pen style). Allowed for exactly one line, the splash tagline 一片安静的花田, set at 40–48 px. It has no Latin letters, no 鸢, and lacks full-width colon, curly quotes, parentheses, ellipsis and middle dot, so **never use it anywhere else and never rely on fallback with it**.
4. **Beibei delivery:** its licence is confirmed by the owner (free commercial use). Still do **not** bundle the full 10 MB font: it has only about 5,000 characters, no Latin letters and gaps in punctuation. Convert the 7 characters of the tagline to **SVG outlines** (fill = `currentColor`, so it follows the theme), or subset to those 8 characters. Keep the licence text with the font file in `design/fonts/`.
5. **Jason 7 gaps:** the middle dot (·) and, in 7 only, full-width parentheses （）are missing; they fall back to the body font. Avoid them in hand notes.
6. **Subset** Jason 7 (9.3 MB) to the characters used in the app strings and regenerate when copy changes. Keep the unsubsetted OFL font in the repo's `design/fonts/` for regeneration, with the OFL text.
7. **Fallback order** (Caveat first so digits stay in the brand hand): Caveat, Jason Handwriting 7, Xiaolai SC, LXGW WenKai, Kaiti SC.

### Z1.3 Type scale (use these instead of the English values in T2)

Chinese characters fill the whole em box, look larger at the same size, and need more line height.

| Style | English | Chinese |
|---|---|---|
| Display | Fraunces Light 56 / 60, tracking -0.03em | Noto Serif SC Light **50 / 68**, tracking 0 |
| Title | Fraunces Light 38 / 42 | Noto Serif SC Light **34 / 48**, tracking 0 |
| Heading | Fraunces Light 26 / 30 | Noto Serif SC Light **24 / 34**, tracking 0 |
| Home headline | Fraunces Light 32 / 1.1 | Noto Serif SC Light **28 / 38** |
| Hero card title | Fraunces Light 28 / 1.1 | Noto Serif SC Light **26 / 36** |
| Breath instruction (吸气 / 呼气) | Fraunces Light 44 | Noto Serif SC Light **40 / 52**, tracking +0.04em |
| Meditation title | Fraunces Light 40 | Noto Serif SC Light **36 / 48** |
| Body | DM Sans 400, 16 / 24 | Noto Sans SC Regular **16 / 26** (1.6+) |
| Button | DM Sans 500, 16 | Noto Sans SC Medium **16 / 20**, tracking +0.02em |
| Sub line | DM Sans 16 | Noto Sans SC Regular **16 / 24** |
| Caption, time labels | DM Sans 13 / 18 | Noto Sans SC Regular **13 / 20** (never below 12) |
| Eyebrow label | DM Sans 600, 12–13, uppercase, +0.1 to 0.14em | Noto Sans SC Medium **12 / 16**, no uppercase, +0.08em |
| Hand note | Caveat 600, 28 | Jason Handwriting 7 **30 / 40**, tracking 0 (never below 28; thin strokes) |

### Z1.4 Rules

1. **Tracking:** never negative. 0 for large text; small positive (max +0.04em) for very short phrases such as 吸气 / 呼气.
2. **Line height:** always set explicitly. Headlines 1.4–1.5, body 1.6–1.7. Default CJK font metrics are tall and can clip in pill buttons and the 26 px week dots.
3. **Weight:** nothing lighter than Light (300). Below 20 px use Regular (400); thin strokes break up on screens.
4. **No uppercase, no italics.** Remove the uppercase from eyebrow labels. Emphasis by weight or colour.
5. **Punctuation:** full-width marks（，。、；：？！）and curly quotes “ ”. No closing punctuation at the start of a line. Use `line-break: strict` and, where supported, `text-spacing-trim: trim-start`.
6. **Chinese next to digits or Latin:** a thin space between them ("7 分钟", "Fieldnote 花田"). Use `text-autospace: normal` where supported, otherwise a real space or U+2009.
7. **Wrapping:** `text-wrap: balance` on headlines so a two-line headline never leaves a single character on line 2. Chinese may break between any two characters.
8. **Numbers:** keep tabular figures for the time bar (DM Sans digits). Date format: 12月21日 周三 7:42.
9. **Length:** Chinese strings are usually 40–60% as wide as English at the same size. Keep the existing boxes; do not stretch layouts.

### Z1.5 Session screens in Chinese

- **Breath:** 吸气 / 呼气 at 40 / 52, +0.04em, centred at top 560, 300 ms cross-fade every 6 s (same as English). Sub line stays fixed.
- **Meditation title:** 36 / 48 centred at top 470; names such as 睡前放松 fit on one line at 390 wide.
- Flower animation, sizes and positions do not change.

### Z1.6 Font loading and app size

- Full CJK fonts are several MB per weight. **Do not bundle them whole.**
- Body: use the phone's **system** Chinese font.
- Display and hand fonts are used in few places. **Subset** them to the characters actually used in the app strings (a few hundred), bundle the subset, and regenerate when copy changes. Latin still comes from Fraunces and Caveat.
- On web, serve Noto Serif SC, Noto Sans SC and Jason Handwriting 7 with `unicode-range` slicing (Google Fonts and fontsource do this) and `font-display: swap`.
- Licence: all three are SIL Open Font License 1.1, so bundling is allowed.

---

## Z2. Tone of voice (中文语气)

Same personality as English Fieldnote: **a quiet field notebook, not a coach.** Warm, short, unhurried. It invites; it never pushes, scores or scolds.

### Z2.1 Principles

1. **平静 Calm.** Short sentences. No exclamation marks (！) except very rare, genuinely joyful moments. No emoji.
2. **温柔 Gentle.** Soft verbs: 慢慢、轻轻、安稳、舒展. Avoid hard verbs: 必须、立即、马上、坚持、打卡.
3. **邀请而不命令 Invite, don't command.** "从一次慢慢的呼吸开始" rather than "现在开始呼吸！".
4. **你 not 您.** Address the user as 你: friendly, equal, not formal and not slangy. Never 亲 / 宝子 / 小可爱 (shopping or influencer tone).
5. **No pressure, no loss.** Nothing wilts, no streaks to lose. Never use 连续、断签、错过、失败、落后、荒废. A missed day is simply a day with no flower.
6. **No medical claims.** Do not promise to treat or cure anything (治疗、治愈、缓解焦虑症、改善失眠). Use 放松、安静、歇一歇、给自己一个停顿.
7. **Nature and notebook imagery, lightly.** 花田、种下、绽开、落笔、记一笔. One image per string at most; don't over-poeticise.
8. **Plain and natural.** Write as a native speaker would speak, not a translation. Avoid 翻译腔 ("让我们一起…来开始你的旅程"). No four-character idiom stacks.
9. **Mood is a record, not a verdict.** Words for feelings are neutral and kind; never "good / bad" rankings. A mood is saved and never changes the flower.

### Z2.2 Do and don't

| Situation | Do | Don't |
|---|---|---|
| Greeting | 早上好 | 欢迎回来，冥想达人！ |
| Start prompt | 从一次慢慢的呼吸开始 | 立即开始今天的修行！ |
| Finished session | 练习完成 | 太棒了！你又完成了一次挑战！ |
| After planting | 已种在花田里 | 恭喜获得新成就！ |
| Skipped planting | 以后再说 | 确定放弃吗？ |
| Missed days | （不提） | 你已经 3 天没有练习了 |
| Mood | 你今天开得怎么样？ | 请评价你今天的心情 |
| Reminder | 花田在等你，几分钟就好 | 别忘了今天的打卡！ |

### Z2.3 Voice by time of day

| | Feel | Example |
|---|---|---|
| 早晨 | clear, light | 早上好。从一次慢慢的呼吸开始。 |
| 正午 | steady, open | 下午好。给自己一个安稳的停顿。 |
| 夜晚 | slow, soft, lowest energy | 晚上好。让这一天慢慢放下。 |

No user name yet: greetings are just 早上好 / 下午好 / 晚上好. Add the name after a comma only when the app has one.

At night use the softest, slowest wording and the fewest words.

### Z2.4 Punctuation and style details

- Sentence-final 。is fine in body text; omit it on buttons, tabs and single short labels.
- Use ，and、normally; don't join clauses with exclamation marks.
- Use “ ” for quotes, （ ）for parentheses, ……for ellipsis (six dots), — as 一 em dash "——".
- Separator in titles: " · " with spaces (晨间呼吸 · 7 分钟).
- Numbers: Arabic numerals with a unit and a thin space (7 分钟, 本周 9 朵花).
- Do not mix 您 and 你 anywhere.

---

## Z3. Wording

### Z3.1 Glossary (always use these terms)

| English | 简体中文 | Note |
|---|---|---|
| Fieldnote | Fieldnote | brand name stays Latin |
| Field | 花田 | the collection space; avoid 田地、农田 |
| Plant (verb) | 种下 | button "种在这里" for placing |
| Flower | 花 / 朵 | counter 朵: 9 朵花 |
| Bloom (verb) | 绽放 / 开 | 绽开 for flowers; 开 in mood line "你今天开得怎么样" |
| Session | 练习 | covers breath and meditation |
| Breath exercise | 呼吸练习 | |
| Meditation | 冥想 | |
| Mood | 心情 | |
| Surprise me | 给我惊喜 | random pick |
| Choose a flower | 选一朵花 | |
| Today / Practice / Field / You | 今日 / 练习 / 花田 / 我的 | tab bar, 2 characters each where possible |
| Week / Month / All time | 周 / 月 / 全部 | |
| Morning / Noon / Night | 清晨 / 正午 / 夜晚 | the three themes |

### Z3.2 Flower names

Use common names. **Poppy is 虞美人, not 罂粟** (familiar flower name, avoids drug association).

| English | 简体中文 |
|---|---|
| Poppy | 虞美人 |
| Cornflower | 矢车菊 |
| Anemone | 银莲花 |
| Hollyhock | 蜀葵 |
| Sweet pea | 香豌豆 |
| Scabious | 松虫草 |
| Lily | 百合 |
| Iris | 鸢尾 |
| Lavender | 薰衣草 |
| Moon lily | 月百合 |

Per time of day (same as English): 早晨 虞美人 · 矢车菊 · 银莲花 · 蜀葵; 正午 香豌豆 · 松虫草 · 蜀葵 · 百合; 夜晚 鸢尾 · 薰衣草 · 月百合 · 松虫草.

### Z3.3 String table (EN → 简体中文)

**Home**

| English | 简体中文 |
|---|---|
| good morning / afternoon / evening | 早上好 / 下午好 / 晚上好 |
| Begin with one slow breath | 从一次慢慢的呼吸开始 |
| Take a steady pause | 给自己一个安稳的停顿 |
| Let the day go | 让这一天慢慢放下 |
| Morning breath · 7 min | 晨间呼吸 · 7 分钟 |
| Midday reset · 5 min | 午间调息 · 5 分钟 |
| Wind down · 10 min | 睡前放松 · 10 分钟 |
| Begin | 开始 |
| For later today | 今天稍后 |
| This week | 本周 |
| Reflect / Breathe / Sleep / Focus / Unwind | 沉思 / 呼吸 / 睡眠 / 专注 / 舒缓 |
| Today / Practice / Field / You | 今日 / 练习 / 花田 / 我的 |

**Exercises**

| English | 简体中文 |
|---|---|
| Grow like a sweet pea | 像香豌豆一样生长 |
| Open like a poppy | 像虞美人一样绽开 |
| Close like an iris | 像鸢尾一样收拢 |
| Breathe in / Breathe out | 吸气 / 呼气 |
| four slow counts | 慢慢数四拍 |
| steady, open breaths | 平稳、舒展的呼吸 |
| long, slow exhales | 长长的、缓缓的呼气 |
| morning breath / midday light / evening stillness | 晨间呼吸 / 正午的光 / 傍晚的静谧 |
| morning, guided / midday, guided / evening, guided | 清晨引导 / 午间引导 / 夜晚引导 |
| Body scan / Midday reset / Sleep wind-down | 身体扫描 / 午间调息 / 睡前放松 |
| 20 min guided | 20 分钟引导 |
| session complete | 练习完成 |

**Planting flow**

| English | 简体中文 |
|---|---|
| Choose a flower | 选一朵花 |
| Surprise me | 给我惊喜 |
| Plant it / Plant here | 种下 / 种在这里 |
| Not now / Choose later / Skip / Continue | 以后再说 / 稍后再选 / 跳过 / 继续 |
| tap a spot, or drag the flower | 点一下位置，或拖动花朵 |

**Mood and field**

| English | 简体中文 |
|---|---|
| How are you blooming? | 你今天开得怎么样？ |
| saved to today, never changes your flower | 已记在今天，不会改变你的花 |
| Resting | 歇息 · 合拢也没关系 |
| Tender | 柔软 · 有一点脆弱，有一点柔软 |
| Steady | 平稳 · 平稳而舒展 |
| Bright | 明亮 · 轻盈而清醒 |
| Overflowing | 满溢 · 满是色彩 |
| Your field | 你的花田 |
| Week / Month / All time | 周 / 月 / 全部 |
| 9 flowers this week | 本周 9 朵花 |
| Mood that day | 当天心情 |
| saved that day, it stays as it was | 当天已记录，不会再改变 |

**Splash and brand**

| English | 简体中文 |
|---|---|
| a field of quiet days | 一片安静的花田 |

### Z3.4 Extra strings to add (draft)

These are not in the boards yet but will be needed. Same voice rules apply.

| Context | English (suggested) | 简体中文 |
|---|---|---|
| Reminder (morning) | A few minutes is enough | 几分钟就好 |
| Reminder (noon) | Your field is waiting | 花田在等你 |
| Reminder (night) | Time to put the day down | 该把这一天放下了 |
| Empty field | Your field is quiet for now | 花田还很安静 |
| First flower | Your first flower is in | 第一朵花种下了 |
| Pause | Paused | 已暂停 |
| Resume | Continue | 继续 |
| Leave session | Leave this session? | 要离开这次练习吗？ |
| Leave: confirm / cancel | Leave / Stay | 离开 / 留下 |
| Sound on / off | Sound on / Sound off | 开启声音 / 关闭声音 |
| Replay | Start over | 重新开始 |
| Skip back / forward | Back 15 s / Forward 15 s | 后退 15 秒 / 前进 15 秒 |
| Offline error | You're offline. Your session will be saved when you're back. | 当前没有网络，恢复后会为你保存。 |
| Generic error | Something went wrong. Please try again. | 出了点小问题，请再试一次。 |
| Settings: language | Language | 语言 |
| Settings: notifications | Reminders | 提醒 |

### Z3.4b Practice strings (draft for native review)

For the Practice screens (boards E8 to E11, design system K12 to K24). Same voice rules. "Program" is 课程 (not 程序). Keep lines to one line where the English is one line; Chinese is usually shorter, so no box changes.

**Level 1 and Breathe**

| English | 简体中文 |
|---|---|
| Practice | 练习 |
| Recently used | 最近练习 |
| Practices | 练习类型 |
| Breathe | 呼吸 |
| Meditate | 冥想 |
| Sleep | 睡眠 |
| 5 breathing exercises | 5 种呼吸练习 |
| 5 guided programs | 5 个引导课程 |
| Falling asleep, or sounds | 入睡引导，或只听声音 |
| Slow breath | 慢呼吸 |
| Calming | 安定 |
| Box | 方块呼吸 |
| 4-7-8 | 4-7-8 呼吸 |
| Coherent | 平稳呼吸 |
| Breathe in for 6, out for 6. | 吸气 6 秒，呼气 6 秒。 |
| The Fieldnote rhythm, one steady wave. | Fieldnote 的节奏，一道平稳的浪。 |
| Breathe in for 4, out for 6. | 吸气 4 秒，呼气 6 秒。 |
| A longer breath out helps you settle. | 呼气拉长一点，人会慢慢安定下来。 |
| In 4, hold 4, out 4, hold 4. | 吸 4，停 4，呼 4，停 4。 |
| For focus, and before a stressful moment. | 适合专注，也适合紧张时刻之前。 |
| In 4, hold 7, out 8. | 吸 4，停 7，呼 8。 |
| Good before sleep. | 睡前很合适。 |
| In 5½ seconds, out 5½ seconds. | 吸气 5.5 秒，呼气 5.5 秒。 |
| An even, pleasant rhythm. | 均匀、舒服的节奏。 |
| 1 / 3 / 5 / 10 min | 1 / 3 / 5 / 10 分钟 |
| Start | 开始 |

**Meditate list**

| English | 简体中文 |
|---|---|
| Guided programs, or sit in silence. | 跟着引导练习，或安静地坐一会儿。 |
| Programs | 课程 |
| 5 to 20 min each | 每个 5 到 20 分钟 |
| Turning gently | 轻轻转身 |
| Gentle attention for late pregnancy | 孕晚期的温柔关注 |
| Priming and manifesting | 唤醒与显化 |
| Picture what you want, feel it now | 想象你想要的，现在就感受它 |
| Body scan | 身体扫描 |
| Rest your attention from feet to head | 把注意力从脚慢慢移到头 |
| Focus and morning start | 专注与晨间开启 |
| Begin the day clear and present | 清醒、专注地开始新的一天 |
| Calm and stress release | 平静与减压 |
| Let go of tension, bit by bit | 一点一点，放下紧绷 |
| Silent timer | 静默计时 |
| Sit in silence, at your own length | 安静坐着，时长由你决定 |

**Sleep**

| English | 简体中文 |
|---|---|
| Wind down, or just sound. | 慢慢放松，或只听声音。 |
| Falling asleep | 入睡引导 |
| Guided · 5 to 20 min | 语音引导 · 5 到 20 分钟 |
| Let the day go and sink slowly into deep sleep. | 放下这一天，慢慢沉入深睡。 |
| Sleep sounds | 助眠声音 |
| Sound only | 只有声音 |
| Choose a sound, put the phone down. It switches off by itself. | 选一个声音，放下手机，它会自己关掉。 |
| Pick one, then put the phone down. | 选一个，然后放下手机。 |
| Nature / Music | 自然 / 音乐 |
| Rain | 雨声 |
| Soft rain on the roof | 轻轻落在屋顶的雨 |
| Sea | 海浪 |
| Waves coming and going | 浪来了，又退去 |
| Wind | 风声 |
| Wind in the trees | 风吹过树林 |
| Brown noise | 棕色噪音 |
| A deep, even noise | 低沉、均匀的噪音 |
| Tibetan bowls | 藏式颂钵 |
| Singing bowls and a distant gong | 颂钵声和远处的锣声 |
| Mantra | 梵唱 |
| Om in deep voices | 低沉的“嗡”声 |
| Soft piano | 轻柔钢琴 |
| Slow chords and space | 缓慢的和弦，和留白 |
| Garden | 花园 |
| Gentle kalimba and marimba | 轻柔的卡林巴和马林巴 |
| Choose a sound. It switches off by itself. | 选一个声音，它会自己关掉。 |
| Paused | 已暂停 |
| Plays with the screen off | 熄屏后也会继续播放 |
| Timer · 30 min | 定时 · 30 分钟 |
| Sleep timer | 睡眠定时 |
| The sound fades out when the time is up. | 时间到了，声音会慢慢变小直到停止。 |
| 15 min / 30 min / 1 hour / No limit | 15 分钟 / 30 分钟 / 1 小时 / 不限时 |

**Meditate program**

| English | 简体中文 |
|---|---|
| A slow journey of attention from the feet to the head. | 把注意力慢慢从脚带到头顶。 |
| Length | 时长 |
| 5 / 10 / 15 / 20 min | 5 / 10 / 15 / 20 分钟 |
| Voice and music | 声音与音乐 |
| Female voice · Tibetan bowls | 女声 · 藏式颂钵 |
| Headphones help. It also works with the screen off. | 戴上耳机更好。熄屏后也能继续。 |
| Voice | 声音 |
| Female voice / Male voice | 女声 / 男声 |
| Background music | 背景音乐 |
| No music | 无音乐 |
| Just the voice and the silence | 只有声音和安静 |
| Done | 完成 |
| Save for offline / Saving / Saved (accessible names) | 保存到离线 / 正在保存 / 已保存 |
| Vibration on / off (accessible names) | 开启震动 / 关闭震动 |

Notes: 慢呼吸、颂钵、梵唱 are the common terms; confirm 梵唱 against the actual audio (if it is “嗡” chanting, 嗡声 is also fine). “Turning gently” refers to turning a baby in late pregnancy; confirm the Chinese program name with the content owner.

### Z3.5 Accessibility labels

Screen-reader labels follow the same voice: 虞美人 (flower image), 暂停, 继续, 重新开始, 后退 15 秒, 前进 15 秒, 开启声音, 关闭声音, 关闭. Decorative images get an empty label.

### Z3.6 Brand name in Chinese

Use **Fieldnote** in Latin everywhere (logo, icon, store title). A Chinese name is optional and needs a separate trademark and app-store check in China. Candidates: **花田笔记** (first choice: flower field + notes), 田间笔记, 野花笔记. Do not put a Chinese name in the logo lockup until it passes the check.

---


### Z4 Open points

1. Native-speaker review of all copy (tone, 沉思 for Reflect, 给我惊喜).
2. Traditional Chinese (zh-Hant): use Noto Serif TC / Noto Sans TC / PingFang TC / Jason Handwriting 7 (Traditional-first; check glyphs), and Taiwan or Hong Kong wording (e.g. 設定, 冥想 unchanged, 花田 unchanged).
3. Whether the app wants a Chinese brand name (see 3.6).
4. Voice-guided sessions: the spoken script needs its own tone-of-voice pass (slower, shorter, no filler); not covered here.




---

# Part V: Tone of voice and wording, English

## V1. Voice

A quiet field notebook, not a coach. Warm, short, unhurried. It invites; it never pushes, scores or scolds.

1. **Calm.** Short sentences. No exclamation marks, no emoji.
2. **Gentle.** Soft verbs: slowly, softly, steady, settle. Avoid: must, now, crush, streak, challenge.
3. **Invite, never command.** "Begin with one slow breath", not "Start now!".
4. **No pressure, no loss.** Never mention days missed, streaks or goals. A quiet day is just a day.
5. **No medical claims.** Say relax, settle, pause. Do not say treat, cure or heal anxiety or insomnia.
6. **Name the flower.** "You grew a sweet pea."
7. **Use the hour.** Greetings and prompts follow the time of day: clear in the morning, steady at noon, slowest and softest at night.
8. **Mood is a record.** Mood words are neutral and kind. Never rank them as good or bad.

| Do | Don't |
|---|---|
| Take a steady pause | Great job! You crushed it! |
| Begin with one slow breath | Start now! |
| Your field is waiting | Don't forget your check-in! |
| (say nothing about missed days) | You missed 3 days |
| How are you blooming? | Rate your mood |

## V2. Core strings

| Key | English | 简体中文 |
|---|---|---|
| greeting.morning | good morning | 早上好 |
| greeting.noon | good afternoon | 下午好 |
| greeting.night | good evening | 晚上好 |
| home.headline.morning | Begin with one slow breath | 从一次慢慢的呼吸开始 |
| home.headline.noon | Take a steady pause | 给自己一个安稳的停顿 |
| home.headline.night | Let the day go | 让这一天慢慢放下 |
| home.hero.morning | Grow like a sweet pea | 像香豌豆一样生长 |
| home.hero.noon | Open like a poppy | 像虞美人一样绽开 |
| home.hero.night | Close like an iris | 像鸢尾一样收拢 |
| home.begin | Begin | 开始 |
| home.later | For later today | 今天稍后 |
| home.week | This week | 本周 |
| breath.in / breath.out | Breathe in / Breathe out | 吸气 / 呼气 |
| breath.sub.morning | four slow counts | 慢慢数四拍 |
| breath.sub.noon | steady, open breaths | 平稳、舒展的呼吸 |
| breath.sub.night | long, slow exhales | 长长的、缓缓的呼气 |
| session.complete | session complete | 练习完成 |
| picker.title | Choose a flower | 选一朵花 |
| picker.surprise | Surprise me | 给我惊喜 |
| picker.plant | Plant it | 种下 |
| picker.later | Not now | 以后再说 |
| mood.title | How are you blooming? | 你今天开得怎么样？ |
| mood.note | saved to today, never changes your flower | 已记在今天，不会改变你的花 |
| mood.resting | Resting · Closed up, and that is fine | 歇息 · 合拢也没关系 |
| mood.tender | Tender · A little raw, a little soft | 柔软 · 有一点脆弱，有一点柔软 |
| mood.steady | Steady · Even and open | 平稳 · 平稳而舒展 |
| mood.bright | Bright · Light and awake | 明亮 · 轻盈而清醒 |
| mood.overflowing | Overflowing · Full of colour | 满溢 · 满是色彩 |
| plant.title | Plant it | 种在这里 |
| plant.hint | tap a spot, or drag the flower | 点一下位置，或拖动花朵 |
| plant.later | Choose later | 稍后再选 |
| field.title | Your field | 你的花田 |
| field.segments | Week / Month / All time | 周 / 月 / 全部 |
| field.count | 9 flowers this week | 本周 9 朵花 |
| card.mood | Mood that day | 当天心情 |
| card.note | saved that day, it stays as it was | 当天已记录，不会再改变 |
| tabs | Today / Practice / Field / You | 今日 / 练习 / 花田 / 我的 |
| splash.tagline | a field of quiet days | 一片安静的花田 |

More strings (reminders, pause, errors, settings) are in section Z3.4.



---


## Appendix: flower SVG source

These are the exact symbols from the design file. Place them once in the page or app as `<symbol>`s and reuse them with `<use href="#poppy">`. Set the colours with CSS variables on the element that uses them (`style="--p:#C03C10; --c:#E6C85C"`).

```html
<!-- wobble filter: static, apply once, never animate it -->
<filter id="wobble" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter>

<symbol id="poppy" viewBox="0 0 100 100"><g filter="url(#wobble)" stroke="var(--l,none)" stroke-width="1.5" stroke-linejoin="round"><ellipse cx="50" cy="27" rx="23" ry="26" fill="var(--p)" transform="rotate(0 50 50)"/><ellipse cx="50" cy="27" rx="23" ry="26" fill="var(--p)" transform="rotate(72 50 50)"/><ellipse cx="50" cy="27" rx="23" ry="26" fill="var(--p)" transform="rotate(144 50 50)"/><ellipse cx="50" cy="27" rx="23" ry="26" fill="var(--p)" transform="rotate(216 50 50)"/><ellipse cx="50" cy="27" rx="23" ry="26" fill="var(--p)" transform="rotate(288 50 50)"/><circle cx="50" cy="50" r="13" fill="var(--c)"/><circle cx="50" cy="50" r="5" fill="var(--p)"/></g></symbol>

<symbol id="sweet" viewBox="0 0 100 100"><g filter="url(#wobble)" stroke="var(--l,none)" stroke-width="1.6" stroke-linejoin="round"><path d="M50 54 C 18 54, 8 22, 32 10 C 44 5, 50 14, 50 26 C 50 14, 56 5, 68 10 C 92 22, 82 54, 50 54 Z" fill="var(--p)"/><path d="M50 54 C 40 58, 38 74, 50 80 C 62 74, 60 58, 50 54 Z" fill="var(--c)"/></g></symbol>

<symbol id="iris" viewBox="0 0 100 100"><g filter="url(#wobble)" stroke="var(--l,none)" stroke-width="1.5" stroke-linejoin="round"><ellipse cx="50" cy="28" rx="16" ry="26" fill="var(--p)"/><ellipse cx="30" cy="36" rx="12" ry="22" fill="var(--p)" transform="rotate(-30 30 36)"/><ellipse cx="70" cy="36" rx="12" ry="22" fill="var(--p)" transform="rotate(30 70 36)"/><ellipse cx="26" cy="68" rx="20" ry="13" fill="var(--p2)" transform="rotate(-22 26 68)"/><ellipse cx="74" cy="68" rx="20" ry="13" fill="var(--p2)" transform="rotate(22 74 68)"/><ellipse cx="50" cy="74" rx="14" ry="19" fill="var(--p2)"/><ellipse cx="50" cy="60" rx="5" ry="9" fill="var(--c)"/></g></symbol>

<symbol id="corn" viewBox="0 0 100 100"><g filter="url(#wobble)"><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(0 50 50)"/><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(45 50 50)"/><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(90 50 50)"/><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(135 50 50)"/><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(180 50 50)"/><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(225 50 50)"/><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(270 50 50)"/><ellipse cx="50" cy="24" rx="7" ry="22" fill="var(--p)" transform="rotate(315 50 50)"/><circle cx="50" cy="50" r="8" fill="var(--c)"/></g></symbol>

<symbol id="anem" viewBox="0 0 100 100"><g filter="url(#wobble)" stroke="var(--l,none)" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="50" cy="30" rx="15" ry="24" fill="var(--p)" transform="rotate(0 50 50)"/><ellipse cx="50" cy="30" rx="15" ry="24" fill="var(--p)" transform="rotate(60 50 50)"/><ellipse cx="50" cy="30" rx="15" ry="24" fill="var(--p)" transform="rotate(120 50 50)"/><ellipse cx="50" cy="30" rx="15" ry="24" fill="var(--p)" transform="rotate(180 50 50)"/><ellipse cx="50" cy="30" rx="15" ry="24" fill="var(--p)" transform="rotate(240 50 50)"/><ellipse cx="50" cy="30" rx="15" ry="24" fill="var(--p)" transform="rotate(300 50 50)"/><circle cx="50" cy="50" r="11" fill="var(--c)"/></g></symbol>

<symbol id="scab" viewBox="0 0 100 100"><g filter="url(#wobble)" stroke="var(--l,none)" stroke-width="1.4" stroke-linejoin="round"><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(0 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(30 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(60 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(90 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(120 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(150 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(180 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(210 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(240 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(270 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(300 50 50)"/><ellipse cx="50" cy="20" rx="6" ry="15" fill="var(--p)" transform="rotate(330 50 50)"/><circle cx="50" cy="50" r="15" fill="var(--c)"/></g></symbol>

<symbol id="lily" viewBox="0 0 100 100"><g filter="url(#wobble)" stroke="var(--l,none)" stroke-width="1.4" stroke-linejoin="round"><path d="M50 50 C 38 32, 42 12, 50 3 C 58 12, 62 32, 50 50 Z" fill="var(--p)" transform="rotate(0 50 50)"/><path d="M50 50 C 38 32, 42 12, 50 3 C 58 12, 62 32, 50 50 Z" fill="var(--p)" transform="rotate(60 50 50)"/><path d="M50 50 C 38 32, 42 12, 50 3 C 58 12, 62 32, 50 50 Z" fill="var(--p)" transform="rotate(120 50 50)"/><path d="M50 50 C 38 32, 42 12, 50 3 C 58 12, 62 32, 50 50 Z" fill="var(--p)" transform="rotate(180 50 50)"/><path d="M50 50 C 38 32, 42 12, 50 3 C 58 12, 62 32, 50 50 Z" fill="var(--p)" transform="rotate(240 50 50)"/><path d="M50 50 C 38 32, 42 12, 50 3 C 58 12, 62 32, 50 50 Z" fill="var(--p)" transform="rotate(300 50 50)"/><circle cx="50" cy="50" r="6" fill="var(--c)"/></g></symbol>

<symbol id="lav" viewBox="0 0 60 160"><g filter="url(#wobble)"><path d="M30 158 C 28 110, 32 60, 30 12" stroke="var(--s)" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="22" cy="22" rx="7" ry="11" fill="var(--p)" transform="rotate(-25 22 22)"/><ellipse cx="38" cy="35" rx="7" ry="11" fill="var(--p)" transform="rotate(25 38 35)"/><ellipse cx="22" cy="48" rx="7" ry="11" fill="var(--p)" transform="rotate(-25 22 48)"/><ellipse cx="38" cy="61" rx="7" ry="11" fill="var(--p)" transform="rotate(25 38 61)"/><ellipse cx="22" cy="74" rx="7" ry="11" fill="var(--p)" transform="rotate(-25 22 74)"/><ellipse cx="38" cy="87" rx="7" ry="11" fill="var(--p)" transform="rotate(25 38 87)"/><ellipse cx="22" cy="100" rx="7" ry="11" fill="var(--p)" transform="rotate(-25 22 100)"/><ellipse cx="38" cy="113" rx="7" ry="11" fill="var(--p)" transform="rotate(25 38 113)"/><ellipse cx="30" cy="12" rx="6" ry="10" fill="var(--p)"/></g></symbol>

<symbol id="holly" viewBox="0 0 60 200"><g filter="url(#wobble)"><path d="M30 198 C 28 140, 32 80, 30 20" stroke="var(--s)" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="30" cy="22" r="9" fill="var(--p)"/><circle cx="22" cy="58" r="18" fill="var(--p)"/><circle cx="40" cy="104" r="22" fill="var(--p)"/><circle cx="22" cy="58" r="6" fill="var(--c)"/><circle cx="40" cy="104" r="7" fill="var(--c)"/><ellipse cx="14" cy="150" rx="12" ry="22" fill="var(--s)" transform="rotate(-30 14 150)"/></g></symbol>

<symbol id="leaf" viewBox="0 0 100 100"><g filter="url(#wobble)"><path d="M12 88 C 8 40, 40 8, 90 10 C 92 58, 60 90, 12 88 Z" fill="var(--p)"/><path d="M14 86 C 40 60, 60 36, 86 14" stroke="var(--c)" stroke-width="2.5" fill="none" stroke-linecap="round"/></g></symbol>

<symbol id="bud" viewBox="0 0 100 100"><g filter="url(#wobble)"><ellipse cx="30" cy="86" rx="8" ry="18" fill="var(--s)" transform="rotate(-50 30 86)"/><ellipse cx="70" cy="86" rx="8" ry="18" fill="var(--s)" transform="rotate(50 70 86)"/><ellipse cx="38" cy="50" rx="16" ry="30" fill="var(--p2)" transform="rotate(-12 38 50)"/><ellipse cx="62" cy="50" rx="16" ry="30" fill="var(--p2)" transform="rotate(12 62 50)"/><ellipse cx="50" cy="48" rx="18" ry="34" fill="var(--p)"/></g></symbol>

```
