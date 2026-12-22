// All audio fade times in one place (design system K21, animation spec 8a.5). Seconds.
// Every fade uses an eased curve, never a linear ramp: ease-in-out for single fades, equal-power for crossfades.

export const FADE = {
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

/** Where the fades run: Web Audio GainNodes (needed on iPhone, where audio.volume is read-only). Set false to fall back to audio.volume. */
export const USE_WEB_AUDIO_GAIN = true;
