# Medi (此刻)

A web app for breathing, meditation and sleep. The interface is in Chinese (default) and English, reads left to right, and can be installed on your phone like a native app (PWA).

**URL:** https://<your-github-username>.github.io/medi/

## What's in this version

- **Breathing:** 4 exercises (calming, box, 4-7-8, coherent) with a guiding circle, sound and vibration.
- **Landing page** at the root URL, with the app itself under `/app/`.
- **Guided meditation:** 5 topics (priming and manifesting, calm and stress, body scan, falling asleep, focus and morning), each in 5, 10, 15 and 20 minutes, with a female or male voice, synced captions and original background music.
- **Silent timer:** opening and closing bells, interval bells, and music or a background sound.
- **Sleep:** rain, sea, wind and brown noise, with a sleep timer. It keeps playing with the screen off, and can be controlled from the lock screen.
- **Progress:** day streak, minutes, a weekly chart, history and mood.
- **Help now:** helplines in Israel and worldwide.
- **Works offline** after the first visit.

## Languages

- The UI is available in Chinese (default) and English. Switch between them from the language selector. The choice is remembered on the device.
- Both languages are laid out left to right.
- Source strings in the code are written in English and act as translation keys. Chinese translations live in `lib/dict-zh.ts`. English uses the keys as they are. To add or change text, write the English string in the component and add its Chinese translation to `lib/dict-zh.ts`.
- The meditation scripts in `content/guided.json` are in Mandarin, and the recorded guidance and synced captions are in Mandarin for both UI languages. `lib/dict-en.ts` only maps the Mandarin topic titles to English. Music, breathing, the timer and sleep work in every language.

## Content and assets

- **Voice:** Gemini TTS (`gemini-2.5-pro-preview-tts`, voices Sulafat and Algieba). The scripts are in `content/guided.json`.
- **Music:** 8 original pieces generated with Google's Lyria (ocean waves, Tibetan bowls, Indian raga, mantra, piano, dawn, garden, night), each stitched from 4 segments into a seamless loop.
- **Images:** Gemini 3 Pro Image, in `public/img`.
- Nature sounds are still generated in the browser (Web Audio).
- The raw files (one voice clip per sentence, music segments and original images) live in the `assets-raw` branch. To rebuild after a script change: `npm run audio -- <raw folder>`. The script stretches the silences so each meditation comes out at exactly its target length, and generates the timing file for the captions.

All user data is stored on the device only (localStorage). A meditation can be saved to the device and used offline.

## Installing on your phone

- **iPhone:** open in Safari, tap the Share button, then "Add to Home Screen".
- **Android:** open in Chrome and choose "Install app" from the menu.

## Development

```bash
npm install
npm run dev
```

- `npm run lint`: type check.
- `npm run build`: static build into the `out/` folder.
- `npm run icons`: regenerate the icons.

Every push to `main` is built and deployed to GitHub Pages through `.github/workflows/deploy.yml`.

## Next steps

According to the build plan: user accounts and sync (Supabase), real recorded content on Cloudflare R2, subscriptions, and then an AI component with a safety layer.

## Disclaimer

Medi is a personal wellbeing app. It is not a medical service and does not replace treatment.
