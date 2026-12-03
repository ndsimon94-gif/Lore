/**
 * ─────────────────────────────────────────────────────────────────────────
 *  THE LORE FILM PACKAGE
 * ─────────────────────────────────────────────────────────────────────────
 *  Every LORE film opens and closes the same way, carries the same small
 *  mark, and sets its subtitles the same way — however it was filmed.
 *
 *  This file is the single source of truth for that package. The website
 *  player, the /brand page and (later) any tool that renders the opening
 *  and closing into video files all read from here.
 *
 *  Sequences are written as pure functions of time: give them a number of
 *  seconds and they draw that exact moment. That makes them scrubbable,
 *  testable, and renderable frame by frame to MP4.
 * ─────────────────────────────────────────────────────────────────────────
 */

/** Seconds. */
export const OPENING = {
  duration: 8.4,
  beats: [
    { at: 0, label: "Darkness" },
    { at: 0.4, label: "An ember of light" },
    { at: 0.8, label: "LORE gathers" },
    { at: 4.0, label: "Title card" },
    { at: 7.2, label: "Into the film" },
  ],
} as const;

export const CLOSING = {
  duration: 12,
  beats: [
    { at: 0, label: "The picture rests" },
    { at: 1.0, label: "Told by" },
    { at: 5.2, label: "Credits & care" },
    { at: 9.0, label: "LORE" },
  ],
} as const;

/**
 * The mark that stays on screen while the story plays. Placed top-right,
 * inside the title-safe area, so it never sits on subtitles or a face
 * framed in the centre.
 */
export const BUG = {
  corner: "top-right" as const,
  /** Inset from the frame edge, as a fraction of frame width / height. */
  inset: { x: 0.05, y: 0.05 },
  /** Cap height of the wordmark, as a fraction of frame height. */
  height: 0.022,
  opacity: 0.55,
  /** Seconds after the story begins before the mark fades in, and how long the fade takes. */
  delay: 2,
  fade: 1.2,
};

/** Broadcast-style safe areas, as fractions of the frame. */
export const SAFE = {
  action: 0.035, // keep movement and the mark's surroundings inside this
  title: 0.05, // keep all text inside this
};

export const SUBTITLES = {
  /** Distance of the subtitle baseline from the bottom of the frame. */
  bottom: 0.085,
  maxLines: 2,
  maxCharsPerLine: 42,
  font: "Newsreader",
  background: "rgba(12, 10, 8, 0.62)",
};

/** "Record 0001". Four digits leaves room for the first ten thousand stories. */
export function recordLabel(n: number) {
  return `Record ${String(n).padStart(4, "0")}`;
}

/* ───────────────────────── Easing & timing helpers ───────────────────────── */

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** The site's own easing curve, approximated: slow in, long gentle settle. */
export function ease(x: number) {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** 0 before `a`, 1 after `b`, eased in between. */
export function ramp(t: number, a: number, b: number) {
  return ease((t - a) / (b - a));
}

/** Fades in over [inA, inB], holds, fades out over [outA, outB]. */
export function envelope(t: number, inA: number, inB: number, outA: number, outB: number) {
  return Math.min(ramp(t, inA, inB), 1 - ramp(t, outA, outB));
}
