# Fieldnote 简体中文：字体排版、语气与文案规范

For developers and Claude Code. One file for the Chinese (Simplified, zh-Hans) language option: typography, tone of voice, and wording. The app already has a language switch, so Chinese uses the same layouts, sizes of boxes, colours and animation as English. Only fonts, type sizes and strings change. Chinese copy below is a **draft for native review**.

---

# 1. Typography

## 1.1 Principle

Keep the brand look. Latin letters and digits stay in Fraunces / DM Sans / Caveat (so "Fieldnote", "7 min" and "3:20" look the same in every language). Chinese characters fall back to the next font in the stack.

| Role | Latin (existing) | Chinese (new) | Why |
|---|---|---|---|
| Display, titles | Fraunces Light | **Noto Serif SC** Light (300) | Calm Song-style serif, 8 weights, Light matches Fraunces Light. OFL. |
| Body, buttons, labels | DM Sans | **Noto Sans SC** Regular 400 / Medium 500. On phones use the system font: PingFang SC (iOS), HarmonyOS Sans SC / Noto Sans CJK SC (Android) | Clean, neutral. System font avoids bundling a huge file. |
| Hand notes | Caveat | **Jason Handwriting 7** (清松手寫體7, by Yu Ching Sung; OFL, free commercial use) | Upright, slim, rounded pen handwriting; closest to Caveat's casual notebook tone. Covers every Chinese character in the app strings (incl. 鸢), plus Latin letters. Fallback: Xiaolai 小赖字体, then LXGW WenKai, then Kaiti SC (iOS). |

## 1.2 Font stacks

```css
:lang(zh-Hans) {
  --font-display: "Fraunces", "Noto Serif SC", "Songti SC", "Source Han Serif SC", serif;
  --font-body:    "DM Sans", "PingFang SC", "HarmonyOS Sans SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --font-hand:    "Caveat", "JasonHandwriting7", "Xiaolai SC", "LXGW WenKai", "Kaiti SC", "KaiTi", cursive;
}
```

Latin font first, so digits and Latin letters keep the brand look; only Chinese glyphs use the fallback. Set `lang="zh-Hans"` on the root so the mainland glyph forms are chosen.


## 1.2b Hand-note font rules (decided)

1. **Main hand font: Jason Handwriting 7** (file `JasonHandwriting7.ttf`, from https://github.com/jasonhandwriting/JasonHandwriting, SIL OFL, commercial use free). Use it for greetings, mood captions and short notes only: never for body text, buttons or flower names in lists.
2. **Size:** 30 / 40 minimum 28. Ink colour from the theme (high contrast). Tracking 0. The strokes are thin, so never go smaller.
3. **Special line only: Beibei 贝贝氛围手写体** (brush-pen style). Allowed for exactly one line, the splash tagline 一片安静的花田, set at 40–48 px. It has no Latin letters, no 鸢, and lacks full-width colon, curly quotes, parentheses, ellipsis and middle dot, so **never use it anywhere else and never rely on fallback with it**.
4. **Beibei delivery:** its licence is confirmed by the owner (free commercial use). Still do **not** bundle the full 10 MB font (about 5,000 characters, no Latin letters, gaps in punctuation). Convert the 8 characters of the tagline to **SVG outlines** (fill = `currentColor`) or subset to those 8 characters.
5. **Jason 7 gaps:** the middle dot (·) and, in 7 only, full-width parentheses （）are missing; they fall back to the body font. Avoid them in hand notes.
6. **Subset** Jason 7 (9.3 MB) to the characters used in the app strings and regenerate when copy changes. Keep the unsubsetted OFL font in the repo's `design/fonts/` for regeneration, with the OFL text.
7. **Fallback order** (Caveat first so "Alex" and digits stay in the brand hand): Caveat, Jason Handwriting 7, Xiaolai SC, LXGW WenKai, Kaiti SC.

## 1.3 Type scale (use these instead of the English values)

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

## 1.4 Rules

1. **Tracking:** never negative. 0 for large text; small positive (max +0.04em) for very short phrases such as 吸气 / 呼气.
2. **Line height:** always set explicitly. Headlines 1.4–1.5, body 1.6–1.7. Default CJK font metrics are tall and can clip in pill buttons and the 26 px week dots.
3. **Weight:** nothing lighter than Light (300). Below 20 px use Regular (400); thin strokes break up on screens.
4. **No uppercase, no italics.** Remove the uppercase from eyebrow labels. Emphasis by weight or colour.
5. **Punctuation:** full-width marks（，。、；：？！）and curly quotes “ ”. No closing punctuation at the start of a line. Use `line-break: strict` and, where supported, `text-spacing-trim: trim-start`.
6. **Chinese next to digits or Latin:** a thin space between them ("7 分钟", "Fieldnote 花田"). Use `text-autospace: normal` where supported, otherwise a real space or U+2009.
7. **Wrapping:** `text-wrap: balance` on headlines so a two-line headline never leaves a single character on line 2. Chinese may break between any two characters.
8. **Numbers:** keep tabular figures for the time bar (DM Sans digits). Date format: 12月21日 周三 7:42.
9. **Length:** Chinese strings are usually 40–60% as wide as English at the same size. Keep the existing boxes; do not stretch layouts.

## 1.5 Session screens in Chinese

- **Breath:** 吸气 / 呼气 at 40 / 52, +0.04em, centred at top 560, 300 ms cross-fade every 6 s (same as English). Sub line stays fixed.
- **Meditation title:** 36 / 48 centred at top 470; names such as 睡前放松 fit on one line at 390 wide.
- Flower animation, sizes and positions do not change.

## 1.6 Font loading and app size

- Full CJK fonts are several MB per weight. **Do not bundle them whole.**
- Body: use the phone's **system** Chinese font.
- Display and hand fonts are used in few places. **Subset** them to the characters actually used in the app strings (a few hundred), bundle the subset, and regenerate when copy changes. Latin still comes from Fraunces and Caveat.
- On web, serve Noto Serif SC, Noto Sans SC and Jason Handwriting 7 with `unicode-range` slicing (Google Fonts and fontsource do this) and `font-display: swap`.
- Licence: all three are SIL Open Font License 1.1, so bundling is allowed.

---

# 2. Tone of voice (中文语气)

Same personality as English Fieldnote: **a quiet field notebook, not a coach.** Warm, short, unhurried. It invites; it never pushes, scores or scolds.

## 2.1 Principles

1. **平静 Calm.** Short sentences. No exclamation marks (！) except very rare, genuinely joyful moments. No emoji.
2. **温柔 Gentle.** Soft verbs: 慢慢、轻轻、安稳、舒展. Avoid hard verbs: 必须、立即、马上、坚持、打卡.
3. **邀请而不命令 Invite, don't command.** "从一次慢慢的呼吸开始" rather than "现在开始呼吸！".
4. **你 not 您.** Address the user as 你: friendly, equal, not formal and not slangy. Never 亲 / 宝子 / 小可爱 (shopping or influencer tone).
5. **No pressure, no loss.** Nothing wilts, no streaks to lose. Never use 连续、断签、错过、失败、落后、荒废. A missed day is simply a day with no flower.
6. **No medical claims.** Do not promise to treat or cure anything (治疗、治愈、缓解焦虑症、改善失眠). Use 放松、安静、歇一歇、给自己一个停顿.
7. **Nature and notebook imagery, lightly.** 花田、种下、绽开、落笔、记一笔. One image per string at most; don't over-poeticise.
8. **Plain and natural.** Write as a native speaker would speak, not a translation. Avoid 翻译腔 ("让我们一起…来开始你的旅程"). No four-character idiom stacks.
9. **Mood is a record, not a verdict.** Words for feelings are neutral and kind; never "good / bad" rankings. A mood is saved and never changes the flower.

## 2.2 Do and don't

| Situation | Do | Don't |
|---|---|---|
| Greeting | 早上好，Alex | 欢迎回来，冥想达人！ |
| Start prompt | 从一次慢慢的呼吸开始 | 立即开始今天的修行！ |
| Finished session | 练习完成 | 太棒了！你又完成了一次挑战！ |
| After planting | 已种在花田里 | 恭喜获得新成就！ |
| Skipped planting | 以后再说 | 确定放弃吗？ |
| Missed days | （不提） | 你已经 3 天没有练习了 |
| Mood | 你今天开得怎么样？ | 请评价你今天的心情 |
| Reminder | 花田在等你，几分钟就好 | 别忘了今天的打卡！ |

## 2.3 Voice by time of day

| | Feel | Example |
|---|---|---|
| 早晨 | clear, light | 早上好，Alex。从一次慢慢的呼吸开始。 |
| 正午 | steady, open | 下午好，Alex。给自己一个安稳的停顿。 |
| 夜晚 | slow, soft, lowest energy | 晚上好，Alex。让这一天慢慢放下。 |

At night use the softest, slowest wording and the fewest words.

## 2.4 Punctuation and style details

- Sentence-final 。is fine in body text; omit it on buttons, tabs and single short labels.
- Use ，and、normally; don't join clauses with exclamation marks.
- Use “ ” for quotes, （ ）for parentheses, ……for ellipsis (six dots), — as 一 em dash "——".
- Separator in titles: " · " with spaces (晨间呼吸 · 7 分钟).
- Numbers: Arabic numerals with a unit and a thin space (7 分钟, 本周 9 朵花).
- Do not mix 您 and 你 anywhere.

---

# 3. Wording

## 3.1 Glossary (always use these terms)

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

## 3.2 Flower names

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

## 3.3 String table (EN → 简体中文)

**Home**

| English | 简体中文 |
|---|---|
| good morning / afternoon / evening, Alex | 早上好 / 下午好 / 晚上好，Alex |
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
| Open like a poppy | 像虞美人一样绽开 |
| Grow like a sweet pea | 像香豌豆一样生长 |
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

## 3.4 Extra strings to add (draft)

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

## 3.4b Practice strings (draft for native review)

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
| 4 breathing exercises (see open point 7 in K23) | 4 种呼吸练习 |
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

## 3.5 Accessibility labels

Screen-reader labels follow the same voice: 虞美人 (flower image), 暂停, 继续, 重新开始, 后退 15 秒, 前进 15 秒, 开启声音, 关闭声音, 关闭. Decorative images get an empty label.

## 3.6 Brand name in Chinese

Use **Fieldnote** in Latin everywhere (logo, icon, store title). A Chinese name is optional and needs a separate trademark and app-store check in China. Candidates: **花田笔记** (first choice: flower field + notes), 田间笔记, 野花笔记. Do not put a Chinese name in the logo lockup until it passes the check.

---

# 4. Open points

1. Native-speaker review of all copy (tone, 沉思 for Reflect, 给我惊喜).
2. Traditional Chinese (zh-Hant): use Noto Serif TC / Noto Sans TC / PingFang TC / Jason Handwriting 7 (Traditional-first; check glyphs), and Taiwan or Hong Kong wording (e.g. 設定, 冥想 unchanged, 花田 unchanged).
3. Whether the app wants a Chinese brand name (see 3.6).
4. Voice-guided sessions (Chinese voices and which programs have them): the spoken script needs its own tone-of-voice pass (slower, shorter, no filler); not covered here.
