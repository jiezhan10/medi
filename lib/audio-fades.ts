// All audio fade times in one place (design system K21, animation spec 8a.5). Seconds.
// Every fade uses an eased curve, never a linear ramp: ease-in-out for single fades, equal-power for crossfades.

/** iPhone, iPad and iPadOS (which says "Mac" but has a touch screen). Every browser on iOS uses WebKit. */
export function isIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

/**
 * Where the fades run: Web Audio GainNodes, so they are smooth and the music level can change.
 * NOT on iOS: WebKit stops audio that goes through createMediaElementSource when the screen locks (tested on an
 * iPhone, 23 Dec 2026). There the plain <audio> element is used, so the sound keeps playing with the screen off,
 * and audio.volume is read-only, so fades and the music slider have no effect (see docs/practice-web-notes.md).
 */
export const USE_WEB_AUDIO_GAIN = !isIOS();

const FADE_BASE = {
  meditate: {
    /** Music fades in when the session starts. */
    musicIn: 3,
    /** The voice starts this long after the music, without a fade. */
    voiceDelay: 3,
    /** Music fades out over this long and ends exactly at the end of the session (to confirm). */
    musicOut: 10,
    pause: 0.3,
    resume: 0.3,
    /** The voice dips and returns around a -15 / +15 jump (total). The music keeps looping. */
    skip: 0.3,
    /** Close with X: everything fades out, then stops. */
    close: 1,
  },
  sleep: {
    start: 2,
    /** Old sound out and new sound in at the same time (equal-power). */
    switch: 2,
    pause: 0.5,
    resume: 0.5,
    /** The sleep timer counts down to the start of this fade: with 30 min it begins at 29:40 (to confirm). */
    timerEnd: 20,
  },
  /** Interruption (call, another app): pause with this fade. Never resume by itself. */
  interruption: 0.3,
  /** Crossfade at the loop point of a music file that is not seamless. */
  loopCrossfade: 1.5,
} as const;

/**
 * On iOS there are no fades and no start delay: the sound starts, pauses and stops at once, with plain <audio>
 * elements, exactly as in the first version (8bfd469), which keeps playing with the screen locked.
 */
function plain<T>(o: T): T {
  if (typeof o === "number") return 0 as T;
  if (o && typeof o === "object") return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, plain(v)])) as T;
  return o;
}

export const FADE: typeof FADE_BASE = USE_WEB_AUDIO_GAIN ? FADE_BASE : plain(FADE_BASE);
