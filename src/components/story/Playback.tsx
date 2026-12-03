"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CLOSING, OPENING } from "@/brand/film";
import type { TranscriptSegment } from "@/data/types";

/**
 * Shared playback state for a story page, so the player, its subtitles,
 * the read-along panel and the full transcript all move together.
 *
 * A viewing has phases: the LORE opening, the story itself, the LORE
 * closing. When a story has a real video, the <video> element drives the
 * story's clock; until then (demo records) a simulated clock does.
 */
export type Phase = "idle" | "opening" | "story" | "closing" | "ended";

interface PlaybackState {
  phase: Phase;
  /** Seconds into the current opening or closing sequence. */
  phaseTime: number;
  /** Seconds into the story itself. */
  time: number;
  duration: number;
  playing: boolean;
  simulated: boolean;
  segments: TranscriptSegment[];
  activeIndex: number;
  captionLang: string; // "off" | "original" | "en" | other code
  setCaptionLang: (l: string) => void;
  play: () => void;
  pause: () => void;
  seek: (t: number) => void;
  skip: () => void;
  registerVideo: (v: HTMLVideoElement | null) => void;
  readAlong: boolean;
  setReadAlong: (v: boolean) => void;
}

const Ctx = createContext<PlaybackState | null>(null);

export function usePlayback() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePlayback must be used inside <PlaybackProvider>");
  return c;
}

export function lineFor(seg: TranscriptSegment, lang: string): string | undefined {
  if (lang === "off") return undefined;
  if (lang === "original") return seg.original;
  if (lang === "en") return seg.english;
  return seg.translations?.[lang];
}

export function PlaybackProvider({
  segments,
  duration,
  hasVideo,
  children,
}: {
  segments: TranscriptSegment[];
  duration: number;
  hasVideo: boolean;
  children: ReactNode;
}) {
  const [phase, setPhaseState] = useState<Phase>("idle");
  const [phaseTime, setPhaseTime] = useState(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [captionLang, setCaptionLang] = useState("en");
  const [readAlong, setReadAlong] = useState(false);
  const [dur, setDur] = useState(duration);
  const video = useRef<HTMLVideoElement | null>(null);
  const phaseRef = useRef<Phase>("idle");

  const setPhase = useCallback((p: Phase) => {
    phaseRef.current = p;
    setPhaseState(p);
    setPhaseTime(0);
  }, []);

  const startStory = useCallback(() => {
    setPhase("story");
    if (video.current) void video.current.play();
  }, [setPhase]);

  const startClosing = useCallback(() => {
    video.current?.pause();
    setPhase("closing");
  }, [setPhase]);

  // One clock for the opening, the simulated story, and the closing.
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.25, (now - last) / 1000);
      last = now;
      const p = phaseRef.current;
      if (p === "opening" || p === "closing") {
        const limit = p === "opening" ? OPENING.duration : CLOSING.duration;
        setPhaseTime((pt) => {
          const n = pt + dt;
          if (n >= limit) {
            // Defer the phase change out of the state updater.
            queueMicrotask(() => {
              if (phaseRef.current !== p) return;
              if (p === "opening") startStory();
              else {
                setPhase("ended");
                setPlaying(false);
              }
            });
            return limit;
          }
          return n;
        });
      } else if (p === "story" && !hasVideo) {
        setTime((t) => {
          const n = t + dt;
          if (n >= dur) {
            queueMicrotask(() => phaseRef.current === "story" && startClosing());
            return dur;
          }
          return n;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, hasVideo, dur, startStory, startClosing, setPhase]);

  const registerVideo = useCallback(
    (v: HTMLVideoElement | null) => {
      video.current = v;
      if (!v) return;
      v.addEventListener("timeupdate", () => setTime(v.currentTime));
      v.addEventListener("loadedmetadata", () => Number.isFinite(v.duration) && setDur(v.duration));
      v.addEventListener("ended", () => phaseRef.current === "story" && startClosing());
    },
    [startClosing],
  );

  const play = useCallback(() => {
    const p = phaseRef.current;
    if (p === "idle" || p === "ended") {
      setTime(0);
      if (video.current) video.current.currentTime = 0;
      setPhase("opening");
    } else if (p === "story" && video.current) {
      void video.current.play();
    }
    setPlaying(true);
  }, [setPhase]);

  const pause = useCallback(() => {
    video.current?.pause();
    setPlaying(false);
  }, []);

  /** Moves within the story itself. Seeking always lands in the story. */
  const seek = useCallback(
    (t: number) => {
      const c = Math.max(0, Math.min(dur, t));
      if (video.current) video.current.currentTime = c;
      setTime(c);
      if (phaseRef.current !== "story") {
        setPhase("story");
        if (video.current && playing) void video.current.play();
      }
    },
    [dur, playing, setPhase],
  );

  /** Skips the opening (to the story) or the closing (to the end). */
  const skip = useCallback(() => {
    const p = phaseRef.current;
    if (p === "opening") {
      if (playing) startStory();
      else setPhase("story");
    } else if (p === "closing") {
      setPhase("ended");
      setPlaying(false);
    }
  }, [playing, startStory, setPhase]);

  const activeIndex = useMemo(
    () => (phase === "story" ? segments.findIndex((s) => time >= s.start && time < s.end) : -1),
    [segments, time, phase],
  );

  const value = useMemo<PlaybackState>(
    () => ({
      phase,
      phaseTime,
      time,
      duration: dur,
      playing,
      simulated: !hasVideo,
      segments,
      activeIndex,
      captionLang,
      setCaptionLang,
      play,
      pause,
      seek,
      skip,
      registerVideo,
      readAlong,
      setReadAlong,
    }),
    [phase, phaseTime, time, dur, playing, hasVideo, segments, activeIndex, captionLang, play, pause, seek, skip, registerVideo, readAlong],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
