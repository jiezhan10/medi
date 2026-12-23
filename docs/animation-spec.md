# Fieldnote: animation, illustration and picture spec

**Scene swap (22 Dec 2026):** Morning (6:00 to 11:00) is the yellow scene with the Sweet pea; Noon (11:00 to 17:00) is the green scene with the Poppy. Night is unchanged. Boards F1 to F11 are the reference. All per-hour tables below follow the new pairing.

For the developer (or Claude Code) building the app. Part A covers the breath and meditation animation. Part B covers illustrations, pictures and app assets. Source: boards E1 to E6 in the Fieldnote design file. Checked against the live boards (Exercises, Home, Splash) on 21 Dec 2026.

**Part A: animation (sections 1 to 8). Part B: illustration and pictures (sections 9 to 17).**

Labels used below:
- **Designed** = drawn on the boards.
- **Proposed** = not drawn yet; a sensible default that needs a quick confirmation.

Units are px (CSS) or pt (iOS/Android) on a 390 x 844 phone. Scale the layout to other widths by keeping the 32 margins and centring the flower.

---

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

## 8a. Practice screens: exercises, sheets, player and audio (Designed, boards E9 to E11)

Same principles as section 1: ease-in-out, no overshoot, no bounce. With **reduce motion** on, every slide becomes a fade (150 ms) and the playing bars stand still.

### 8a.1 Breath exercises change the loop

Section 3.2 describes the loop for Slow breath (in 6 s, out 6 s). The five exercises use the same flower and the same easing, only the phases change. A hold keeps the flower still at its current size (scale stays at the end value of the phase before).

| Exercise | In | Hold | Out | Hold | Cycle |
|---|---|---|---|---|---|
| Slow breath (default) | 6 s | 0 | 6 s | 0 | 12 s |
| Calming | 4 s | 0 | 6 s | 0 | 10 s |
| Box | 4 s | 4 s | 4 s | 4 s | 16 s |
| 4-7-8 | 4 s | 7 s | 8 s | 0 | 19 s |
| Coherent | 5.5 s | 0 | 5.5 s | 0 | 11 s |

The word under the flower follows the phase: "Breathe in", "Hold", "Breathe out", "Hold". The counts shown (section 3.3) count each phase down. Haptics (if on and supported): one short tap at the start of "in" and "out", none during holds. Sound (if on): one soft tone at the start of each phase.

### 8a.2 Sheet (Voice and music, Sleep timer)

| Part | Motion |
|---|---|
| Open | Sheet slides up from the bottom 250 ms, ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`). The dim layer fades to black 40 % in the same 250 ms |
| Close | Slides down 200 ms, ease-in. Dim fades out in 200 ms |
| Swipe down | The sheet follows the finger. Release past 30 % of its height or with a quick flick closes it; otherwise it springs back in 200 ms (no overshoot) |
| Reduced motion | Fade 150 ms, no slide |

### 8a.3 Sleep sounds player

| Part | Motion |
|---|---|
| Player appears | Slides up from the bottom 250 ms when the first sound starts. Tab bar is already hidden on this screen |
| Playing row | The 2 px outline fades in over 200 ms. Three bars at the right, each 3 px wide, 4 px apart, height loops between 6 px and 16 px, ease-in-out, durations 0.9 s, 1.2 s and 1.05 s, offset by 0.2 s each |
| Paused | The bars ease down to 6 px in 200 ms and stop. The outline stays |
| Play / Pause button | The glyph cross-fades 150 ms. The button does not scale |
| Timer chip changes | Text cross-fades 150 ms |
| Switching sound | The outline moves to the new row (old fades out 200 ms, new fades in 200 ms) while the audio crossfades (8a.5) |

### 8a.4 Offline icon (Meditate program)

| State change | Motion |
|---|---|
| Not saved to saving | The arrow shrinks to 60 % and a ring draws around it in 200 ms. The ring then turns: stroke-dasharray 56, stroke-dashoffset animates 56 to 0 and repeats, 1.2 s linear (this is the only linear motion; it is a progress cue) |
| Saving to saved | The ring closes, the arrow cross-fades to a check in 200 ms |
| Saved to not saved (length, voice or music changed) | Cross-fade 200 ms |

### 8a.5 Audio fades

All fades use an eased curve (equal-power for crossfades), never linear. Implement with the Web Audio API `GainNode` (`linearRampToValueAtTime` is not eased: use `setTargetAtTime` or a short custom curve with `setValueCurveAtTime`). Keep the fade times below in one constants file.

| Context | Event | Fade |
|---|---|---|
| Meditate | Start | Music in over 3 s. Voice starts about 3 s later, no fade |
| Meditate | End | Music out over 10 s, ending at the session end (confirm) |
| Meditate | Pause / resume | Out 0.3 s / in 0.3 s |
| Meditate | Skip -15 / +15 | Music keeps looping. Voice crossfade 0.3 s |
| Meditate | Close (X) | All out over 1 s, then stop |
| Sleep sounds | Start | In over 2 s |
| Sleep sounds | Switch sound | Crossfade 2 s (old out, new in at the same time) |
| Sleep sounds | Pause / resume | 0.5 s |
| Sleep sounds | Timer ends | Out over 20 s, then stop (confirm) |
| Sleep sounds | No limit | No fade, plays until stopped |
| Any | Interruption (call, other app) | Pause with 0.3 s fade. No automatic resume |
| Any | Loop point not seamless | 1.5 s crossfade at the loop point |

The timer counts down to the **start** of the final fade: with a 30 min timer the 20 s fade begins at 29:40 and the sound is silent at 30:00.

---

# Part B: illustration and pictures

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

- **Chosen concept A: the hour's flower on the hour's ground.** On a 100 x 100 canvas the default flower head is drawn at x 10, y 8, 80 x 80 (80% of the canvas), centred, no outline, no extra shapes, no page and no ruled lines.
- The icon background is the theme ground for the hour (morning `#F9D88A`, noon `#BCCEAE`, night `#26293A`).
- Flower: sweet pea (morning), poppy (noon), iris (night).
- **iOS:** deliver a square **1024 x 1024 PNG, no transparency and no rounded corners**. The system adds the mask (corner radius is about 22.4% of the width). Three alternate icons (morning, noon, night); the morning icon is the default. Changing the icon needs the alternate-icons setting, and iOS shows a confirmation when it changes.
- **Android:** adaptive icon with a **108 x 108 dp** canvas. Keep the flower inside the central **66 x 66 dp** safe zone. Background layer = flat ground colour, foreground layer = the flower. Also supply a monochrome layer (the flower silhouette in one colour) for themed icons.
- It must stay readable at 32 to 40 px: the flower is the whole icon.
- Concepts B (a flower pressed on a notebook page) and C (three flowers on a hill) were drawn on the E6 board and are **not chosen**. Do not build them.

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

# Part C: Chinese version (Simplified Chinese, zh-Hans)

A full Chinese translation of this document is in `Fieldnote-spec-zh.md`. This part is the Chinese typography and copy guide for the app itself. Copy is a **draft** and should be reviewed by a native speaker before release.

## 18. Chinese typography

### 18.1 Principle

Keep the brand look and let the Chinese glyphs fall back to fonts that match its mood. Latin letters and digits stay in Fraunces and DM Sans (so "7 min", "3:20" and "Fieldnote" look the same in every language). Chinese characters come from the next font in the stack.

| Role | Latin (existing) | Chinese (add) | Why |
|---|---|---|---|
| Display and titles | Fraunces Light | **Noto Serif SC** Light (300) | A calm Song-style serif with eight weights from ExtraLight to Black, so Light matches Fraunces Light. Open licence (OFL). |
| Body, buttons, labels | DM Sans | **Noto Sans SC** Regular (400) and Medium (500). On devices, the system font: PingFang SC (iOS), HarmonyOS Sans or Noto Sans CJK SC (Android) | Clean and neutral next to DM Sans. Using the system font on phones avoids shipping a large font. |
| Hand notes | Caveat | **Jason Handwriting 7** (清松手寫體7, by Yu Ching Sung; OFL, free commercial use) | Upright, slim, rounded pen handwriting; closest to Caveat's casual notebook tone. Covers every Chinese character in the app strings (incl. 鸢), plus Latin letters. Fallback: Xiaolai 小赖字体, then LXGW WenKai, then Kaiti SC (iOS). |

### 18.2 Font stacks

```css
:lang(zh-Hans) {
  --font-display: "Fraunces", "Noto Serif SC", "Songti SC", "Source Han Serif SC", serif;
  --font-body:    "DM Sans", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --font-hand:    "Caveat", "JasonHandwriting7", "Xiaolai SC", "LXGW WenKai", "Kaiti SC", "KaiTi", cursive;
}
```

The order matters: the Latin font comes first, so digits and Latin letters keep the brand look, and only the Chinese characters use the fallback. Set `lang="zh-Hans"` on the page so the correct (mainland) glyph forms are chosen.


### 18.2b Hand-note font rules (decided)

1. **Main hand font: Jason Handwriting 7** (file `JasonHandwriting7.ttf`, from https://github.com/jasonhandwriting/JasonHandwriting, SIL OFL, commercial use free). Use it for greetings, mood captions and short notes only: never for body text, buttons or flower names in lists.
2. **Size:** 30 / 40 minimum 28. Ink colour from the theme (high contrast). Tracking 0. The strokes are thin, so never go smaller.
3. **Special line only: Beibei 贝贝氛围手写体** (brush-pen style). Allowed for exactly one line, the splash tagline 一片安静的花田, set at 40–48 px. It has no Latin letters, no 鸢, and lacks full-width colon, curly quotes, parentheses, ellipsis and middle dot, so **never use it anywhere else and never rely on fallback with it**.
4. **Beibei delivery:** its licence is confirmed by the owner (free commercial use). Still do **not** bundle the full 10 MB font (about 5,000 characters, no Latin letters, gaps in punctuation). Convert the 8 characters of the tagline to **SVG outlines** (fill = `currentColor`) or subset to those 8 characters.
5. **Jason 7 gaps:** the middle dot (·) and, in 7 only, full-width parentheses （）are missing; they fall back to the body font. Avoid them in hand notes.
6. **Subset** Jason 7 (9.3 MB) to the characters used in the app strings and regenerate when copy changes. Keep the unsubsetted OFL font in the repo's `design/fonts/` for regeneration, with the OFL text.
7. **Fallback order** (Caveat first so "Alex" and digits stay in the brand hand): Caveat, Jason Handwriting 7, Xiaolai SC, LXGW WenKai, Kaiti SC.

### 18.3 Type scale for Chinese

Chinese characters fill the whole square of the font size, so they look larger than Latin at the same size, and they need more line height. Use the following values instead of the English ones.

| Style | English | Chinese |
|---|---|---|
| Display | Fraunces Light 56 / 60, tracking -0.03em | Noto Serif SC Light **50 / 68**, tracking 0 |
| Title | Fraunces Light 38 / 42 | Noto Serif SC Light **34 / 48**, tracking 0 |
| Heading | Fraunces Light 26 / 30 | Noto Serif SC Light **24 / 34**, tracking 0 |
| Home headline | Fraunces Light 32 / 1.1 | Noto Serif SC Light **28 / 38** |
| Hero card title | Fraunces Light 28 / 1.1 | Noto Serif SC Light **26 / 36** |
| Breath instruction | Fraunces Light 44 | Noto Serif SC Light **40 / 52**, tracking +0.04em |
| Meditation title | Fraunces Light 40 | Noto Serif SC Light **36 / 48** |
| Body | DM Sans 400, 16 / 24 | Noto Sans SC Regular **16 / 26** (1.6 or more) |
| Button | DM Sans 500, 16 | Noto Sans SC Medium **16 / 20**, tracking +0.02em |
| Sub line | DM Sans 16 | Noto Sans SC Regular **16 / 24** |
| Caption, time labels | DM Sans 13 / 18 | Noto Sans SC Regular **13 / 20** (never below 12) |
| Eyebrow label | DM Sans 600, 12 to 13, uppercase, tracking 0.1 to 0.14em | Noto Sans SC Medium **12 / 16**, no uppercase, tracking +0.08em |
| Hand note | Caveat 600, 28 | Jason Handwriting 7 **30 / 40**, tracking 0 (never below 28; thin strokes) |

### 18.4 Rules

1. **Tracking:** never negative for Chinese. Use 0 for large text and a small positive value (up to +0.04em) for short two to four character lines such as "吸气" and "呼气".
2. **Line height:** 1.4 to 1.5 for headlines, 1.6 to 1.7 for body. Always set it explicitly. Chinese fonts have tall default metrics and can clip inside pill buttons and the 26 px week dots.
3. **Weight:** do not go below Light (300). Below 20 px, use Regular (400): thin strokes break up on screens.
4. **No uppercase, no italics.** Eyebrow labels lose their capitals. For emphasis use weight or colour.
5. **Punctuation:** full-width marks (，。、；：？！) and curly quotes “ ”. Do not start a line with a closing mark. Use `line-break: strict` and, where supported, `text-spacing-trim: trim-start`.
6. **Chinese next to digits or Latin:** leave a thin space ("7 分钟", "Fieldnote 花田"). Use `text-autospace: normal` where supported, otherwise add a real space or U+2009.
7. **Wrapping:** use `text-wrap: balance` on headlines so two-line titles do not leave a single character on the second line. Chinese has no word spaces, so allow breaks between any two characters.
8. **Numerals:** keep tabular figures for the time bar (DM Sans digits). Date format: 12月21日, 周三 7:42.
9. **Text length:** most strings are shorter in Chinese than in English (about 40 to 60 percent of the width at the same size). Do not stretch layouts: keep the same boxes and let there be more air.

### 18.5 The session screens in Chinese

- **Breath:** "吸气" / "呼气" at 40 / 52 with tracking +0.04em, centred at top 560 as before. Cross-fade every 6 s as in section 3.3. The sub line is fixed text.
- **Meditation title:** 36 / 48, centred at top 470. Programs with long names (such as "睡前放松") fit on one line at 390 wide.
- The flower animation, sizes and positions do not change.

### 18.6 Fonts in the app (size and loading)

- Full CJK fonts are large (several MB per weight). Do **not** bundle them whole.
- Body text: use the **system** Chinese font on each phone (PingFang SC, HarmonyOS Sans or Noto Sans CJK).
- Display and hand fonts are used only in a few places. **Subset** them to the characters actually used in the app strings (a few hundred characters) and bundle that subset, with Latin from Fraunces and Caveat as before. Rebuild the subset when copy changes.
- On the web, serve Noto Serif SC, Noto Sans SC and Jason Handwriting 7 with `unicode-range` splitting (Google Fonts and fontsource do this) and `font-display: swap`.
- Licences: all three are SIL Open Font License 1.1, so they can be bundled in the app.

### 18.7 Draft copy (English to Simplified Chinese)

| English | 简体中文 |
|---|---|
| good morning / afternoon / evening, Alex | 早上好 / 下午好 / 晚上好，Alex |
| Begin with one slow breath | 从一次慢慢的呼吸开始 |
| Take a steady pause | 给自己一个安稳的停顿 |
| Let the day go | 让这一天慢慢放下 |
| Morning breath · 7 min | 晨间呼吸 · 7 分钟 |
| Midday reset · 5 min | 午间调息 · 5 分钟 |
| Wind down · 10 min | 睡前放松 · 10 分钟 |
| Grow like a sweet pea | 像香豌豆一样生长 |
| Open like a poppy | 像虞美人一样绽开 |
| Close like an iris | 像鸢尾一样收拢 |
| Begin | 开始 |
| For later today | 今天稍后 |
| This week | 本周 |
| Reflect / Breathe / Sleep / Focus / Unwind | 沉思 / 呼吸 / 睡眠 / 专注 / 舒缓 |
| Today / Practice / Field / You | 今日 / 练习 / 花田 / 我的 |
| Breathe in / Breathe out | 吸气 / 呼气 |
| four slow counts | 慢慢数四拍 |
| steady, open breaths | 平稳、舒展的呼吸 |
| long, slow exhales | 长长的、缓缓的呼气 |
| morning breath / midday light / evening stillness | 晨间呼吸 / 正午的光 / 傍晚的静谧 |
| morning, guided / midday, guided / evening, guided | 清晨引导 / 午间引导 / 夜晚引导 |
| Body scan / Midday reset / Sleep wind-down | 身体扫描 / 午间调息 / 睡前放松 |
| 20 min guided | 20 分钟引导 |
| session complete | 练习完成 |
| Choose a flower | 选一朵花 |
| Surprise me | 给我惊喜 |
| Plant it / Plant here | 种下 / 种在这里 |
| Not now / Choose later / Skip / Continue | 以后再说 / 稍后再选 / 跳过 / 继续 |
| How are you blooming? | 你今天开得怎么样？ |
| saved to today, never changes your flower | 已记在今天，不会改变你的花 |
| Resting, Tender, Steady, Bright, Overflowing | 歇息、柔软、平稳、明亮、满溢 |
| Closed up, and that is fine | 合拢也没关系 |
| A little raw, a little soft | 有一点脆弱，有一点柔软 |
| Even and open | 平稳而舒展 |
| Light and awake | 轻盈而清醒 |
| Full of colour | 满是色彩 |
| tap a spot, or drag the flower | 点一下位置，或拖动花朵 |
| Your field | 你的花田 |
| Week / Month / All time | 周 / 月 / 全部 |
| 9 flowers this week | 本周 9 朵花 |
| Mood that day | 当天心情 |
| saved that day, it stays as it was | 当天已记录，不会再改变 |
| a field of quiet days | 一片安静的花田 |
| Morning / Noon / Night | 清晨 / 正午 / 夜晚 |
| Poppy / Cornflower / Anemone / Hollyhock | 虞美人 / 矢车菊 / 银莲花 / 蜀葵 |
| Sweet pea / Scabious / Lily | 香豌豆 / 松虫草 / 百合 |
| Iris / Lavender / Moon lily | 鸢尾 / 薰衣草 / 月百合 |

Note: use 虞美人 (not 罂粟) for the poppy; it is the flower name people know and avoids the drug association.

### 18.8 Brand name in Chinese

Keep **Fieldnote** in Latin letters in the app and the icon. A Chinese name is optional and needs its own trademark and app-store check in China. Proposals: **花田笔记** (my pick: flower field plus note), 田间笔记, 野花笔记. Do not use the Chinese name in the wordmark lockup until it is cleared.

### 18.9 To confirm

1. Native-speaker review of the copy above (tone, "沉思" for Reflect, "给我惊喜").
2. Traditional Chinese (zh-Hant): use Noto Serif TC, Noto Sans TC, PingFang TC and a Traditional hand font (Jason Handwriting is Traditional-first, so check its zh-Hant glyphs), with Taiwan or Hong Kong wording.
3. Whether the Chinese name is wanted.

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
