# Practice: what a PWA can and cannot do (iPhone Safari first)

Written while building K13 to K22. Items marked **test on a device** could not be checked in a desktop browser.

| Wish | Android Chrome | iPhone Safari / home-screen app | What the app does |
|---|---|---|---|
| Plays with the screen off | Yes | **Tested on an iPhone (23 Dec 2026): audio routed through a Web Audio GainNode stops when the screen locks.** So on iOS `USE_WEB_AUDIO_GAIN` is off (`isIOS()` in `lib/audio-fades.ts`) and plain `<audio>` plays. Cost: `audio.volume` is read-only on iPhone, so there are no fades and the music slider does nothing there. A real fix needs fades baked into the audio files | One `<audio>` element per sound, Media Session for lock-screen play and pause |
| Sleep timer with the screen off | Yes | Timers can freeze when the page is not active. The final 20 s fade is scheduled on the audio clock, so it still runs; the stop itself needs the page to wake once | `lib/sleep-player.ts` |
| Fade (not linear) | Yes | Only through Web Audio gain (see above) | `lib/fader.ts`, times in `lib/audio-fades.ts` |
| Vibration | Yes | **No**: the Vibration API does not exist on any iPhone browser | The vibration button is hidden when `navigator.vibrate` is missing |
| Offline saving | Cache API and service worker | Cache API works; no Background Fetch, so the page must stay open while a file saves; the system can clear storage under pressure | Offline icon with three states, `components/OfflineIcon.tsx`, `public/sw.js` |
| Resume after a call or another app | Not allowed to resume by itself (K21) | Same | We pause and never resume on our own |
| Back button closes the sheet | Yes | Yes (swipe back) | `components/Sheet.tsx` pushes a history entry |
| Start by tapping Recently used | Yes | The next screen starts the sound from a navigation, not from the tap itself. iOS can refuse that; the session then opens paused and one tap on Play starts it | `?go=1` on the target screen |

First-time defaults (10 min, Female voice, Tibetan bowls, Slow breath 3 min, sleep timer 30 min) are in `lib/choices.ts`. Fade times are in `lib/audio-fades.ts`.
