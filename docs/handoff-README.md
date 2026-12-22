# Fieldnote: handoff to code

Start here. Updated 22 Dec 2026. Phone layout only (390 px). **The wide-screen layout is not designed yet:** centre a 390 px column on wide screens for now.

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

Design file boards: E1 Brand, E2 Concept, E3 Home, E4 Exercises, E5 Flow, E6 Splash, E7 Design system, E8 Practice level 1, E9 Breathe and Meditate lists, E10 Sleep, E11 Meditate program and drawer.

## Screens

| Screen | Board | Spec |
|---|---|---|
| Splash | E6 | K11, section 13 |
| Today (Home) | E3 | K4 |
| Breath session, Meditation session | E4 | K5, Part M |
| Flower picker, mood, Plant it | E5 | K6 to K8 |
| Field and flower card | E5 | K9, K10 |
| Practice (Recently used, Practices) | E8 | K13 |
| Breathe | E9 | K14 |
| Meditate list | E9 | K15 |
| Sleep (two doors) | E10 | K16 |
| Sleep sounds, player, timer sheet | E10 | K17, K19 |
| Meditate program, Voice and music drawer | E11 | K18, K19 |
| Remembered choices | E11 | K20 |

## Not designed yet (build with the suggestion, or ask)

| Screen | Suggestion |
|---|---|
| Silent timer | K18 layout with length chips and no voice or music |
| Falling asleep (program) | K18 layout, eyebrow "Sleep", lengths 5, 10, 15, 20 |
| Wide-screen layout | Centred 390 px column |
| You tab | Rows and icons are listed (T5), screen not drawn |

## Open decisions

1. First-time defaults: 10 min, Female voice, Tibetan bowls (marked "to confirm").
2. Back from the sound list: does the sound keep playing? Suggested: yes.
3. Fade lengths at the end: 10 s (meditation music) and 20 s (sleep timer). Used as proposed.
4. Program content: only Body scan has its exact text and lengths. Other programs need description, lengths and voices.
5. The Breathe card says "4 breathing exercises", the Breathe screen has five. Align one of them.
6. Early stop: F7 says a session stopped before the halfway mark plants nothing and at or after it plants as usual. Confirm this is what was meant by "the halfway mark does not plant a flower".
7. Chinese copy is a draft for native review.

## Web risks to check first

- Playing with the screen off, the sleep timer and offline saving are limited in mobile browsers, most of all iPhone Safari. Test a PWA early.
- The Vibration API does not exist on iPhone browsers. The vibration icon is hidden there.
- The sheet must close on the phone back button.

## Still to tidy on the design file (not done, needs a go-ahead)

- E6 Splash board still marks app icon B as "chosen". The decision is A.
- E8 board title still says "recently used and categories".
- Concept and Flow boards still list "stopped early" as an open question.
