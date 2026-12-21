# Fonts used by Fieldnote (design source)

## Jason Handwriting 7 (清松手寫體7)

- File: `JasonHandwriting7.ttf` (unsubsetted, kept here only to regenerate the subset).
- Author: Jason (Yu Ching Sung / 游清松). Licence: SIL Open Font License 1.1; free for personal and commercial use.
- Source: https://github.com/jasonhandwriting/JasonHandwriting (README, copied below).
- Used for Chinese hand notes (greetings, mood captions, short notes) only. The app ships a subset
  (`app/fonts/JasonHandwriting7-subset.woff2`) with just the characters used in `lib/dict-zh.ts`.
  Regenerate it after copy changes with `npm run fonts` (see `scripts/build_fonts.py`).
- Known gaps: no middle dot (·) and no full-width parentheses （）; those fall back to the body font. Avoid them in hand notes.

> JasonHandwriting 1/2/3/4/5/6/7/8/9 are created by Jason (Yu Ching Sung) under SIL Open Font License.
> 個人/企業使用100%完全免費！任何型式的商用，也100%完全免費！

## Beibei (贝贝氛围手写体)

Used for one line only: the splash tagline 一片安静的花田. The font is NOT in this repository and is never bundled:
the line is converted to SVG outlines in `lib/tagline-zh.ts`. Its licence has not been confirmed in writing yet,
so confirm it before releasing to users. Regenerate with `npm run fonts -- /path/to/Beibei_Handwriting.ttf`.
