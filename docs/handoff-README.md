# Fieldnote: handoff to code

Start here. Updated 22 Dec 2026. Phone layout only (390 px). **The wide-screen layout is not designed yet:** centre a 390 px column on wide screens for now.

## Scene swap (decided 22 Dec 2026)

Morning (06:00 to 11:00) is now the **yellow scene with the Sweet pea family** and Noon (11:00 to 17:00) is the **green scene with the Poppy family**. Night is unchanged. Colours, components, flowers, wordmark and splash all swap together. The app icon does not change: it is always the poppy on sage. Words stay with the hour (greetings, "Morning breath", "Midday reset", Meditate suggestions). The F boards and every md file already show the new pairing. Saved flowers keep their flower id, so history does not change.

Suggested order for code: job 1, the swap (scene bundles `honey` / `sage` / `night`, one hour to bundle function, tests at 05:59, 06:00, 10:59, 11:00, 16:59, 17:00). Job 2, the Practice redesign.

## Files and reading order

| # | File | What it is |
|---|---|---|
| 1 | `Fieldnote-handoff-README.md` | This page |
| 2 | `Fieldnote-design-system.md` | The contract: concept and rules (F), tokens and icons (T), components and screens (K, Practice is K12 to K24), motion (M), illustration (I), Chinese (Z) |
| 3 | `Fieldnote-animation-spec.md` | Motion in detail, with section 8a for the Practice screens, sheets, player and audio fades |
| 4 | `Fieldnote-zh-typography-voice-wording.md` | Chinese fonts, voice and every Chinese string (section 3.4b has the Practice strings) |
| 5 | `fieldnote-icons.svg` | The 24-icon sprite |
| 6 | `JasonHandwriting7-subset.woff2` | Chinese hand-note font (main). Beibei is used only for one splash tagline line |
| 7 | `Fieldnote-spec-zh.md` | Older Chinese-language copy of the spec. The design system file wins where they differ |

Reference boards (the F series, scene swap applied; the older E series is superseded): F1 Brand, F2 Concept, F3 Home, F4 Exercises, F5 Flow, F6 Splash, F7 Design system, F8 Practice level 1, F9 Breathe and Meditate lists, F10 Sleep, F11 Meditate program and drawer.

## Screens

| Screen | Board | Spec |
|---|---|---|
| Splash | F6 | K11, section 13 |
| Today (Home) | F3 | K4 |
| Breath session, Meditation session | F4 | K5, Part M |
| Flower picker, mood, Plant it | F5 | K6 to K8 |
| Field and flower card | F5 | K9, K10 |
| Practice (Recently used, Practices) | F8 | K13 |
| Breathe | F9 | K14 |
| Meditate list | F9 | K15 |
| Sleep (two doors) | F10 | K16 |
| Sleep sounds, player, timer sheet | F10 | K17, K19 |
| Meditate program, Voice and music drawer | F11 | K18, K19 |
| Remembered choices | F11 | K20 |

## Not designed yet (build with the suggestion, or ask)

| Screen | Suggestion |
|---|---|
| Silent timer | K18 layout with length chips and no voice or music |
| Falling asleep (program) | K18 layout, eyebrow "Sleep", lengths 5, 10, 15, 20 |
| Wide-screen layout | Centred 390 px column |
| You tab | Rows and icons are listed (T5), screen not drawn |

## Web risks to check first

- Playing with the screen off, the sleep timer and offline saving are limited in mobile browsers, most of all iPhone Safari. Test a PWA early.
- The Vibration API does not exist on iPhone browsers. The vibration icon is hidden there.
- The sheet must close on the phone back button.

## Still to tidy on the design file (not done, needs a go-ahead)

- F8 board title still says "recently used and categories".
- Concept and Flow boards still list "stopped early" as an open question.
