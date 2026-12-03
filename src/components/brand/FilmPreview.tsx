"use client";

import { useEffect, useState } from "react";
import { BUG, CLOSING, OPENING, SAFE, SUBTITLES } from "@/brand/film";
import type { StoryImage } from "@/data/types";
import { FilmBug } from "../film/FilmBug";
import { FilmClosing } from "../film/FilmClosing";
import { FilmOpening } from "../film/FilmOpening";
import type { FilmStory } from "../film/types";
import { Still } from "../Still";
import styles from "./FilmPreview.module.css";

type Part = "opening" | "story" | "closing";

const PARTS: { key: Part; label: string }[] = [
  { key: "opening", label: "Opening" },
  { key: "story", label: "During the story" },
  { key: "closing", label: "Closing" },
];

/**
 * A working preview of the film package. Play or scrub any part, for any
 * story in the archive, with the safe areas shown or hidden.
 */
export function FilmPreview({ stories }: { stories: { film: FilmStory; image: StoryImage }[] }) {
  const [part, setPart] = useState<Part>("opening");
  const [index, setIndex] = useState(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [safe, setSafe] = useState(false);

  const length = part === "opening" ? OPENING.duration : part === "closing" ? CLOSING.duration : 0;
  const beats = part === "opening" ? OPENING.beats : part === "closing" ? CLOSING.beats : [];
  const { film, image } = stories[index];

  useEffect(() => {
    if (!playing || !length) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setT((x) => {
        const n = x + dt;
        if (n >= length) {
          setPlaying(false);
          return length;
        }
        return n;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, length]);

  const choose = (p: Part) => {
    setPart(p);
    setT(0);
    setPlaying(p !== "story");
  };

  return (
    <div className={styles.preview}>
      <div className={styles.toolbar}>
        <div className={styles.parts} role="group" aria-label="Part of the film">
          {PARTS.map((p) => (
            <button key={p.key} type="button" aria-pressed={part === p.key} onClick={() => choose(p.key)}>
              {p.label}
            </button>
          ))}
        </div>
        <label className={styles.storyPick}>
          <span className="sr-only">Story</span>
          <select
            value={index}
            onChange={(e) => {
              setIndex(Number(e.target.value));
              setT(0);
              setPlaying(part !== "story");
            }}
          >
            {stories.map((s, i) => (
              <option key={s.film.record} value={i}>
                {s.film.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className={styles.stage}>
        <Still image={image} className={styles.picture} />
        <div className={styles.layer}>
          {part === "story" && (
            <>
              <FilmBug opacity={BUG.opacity} />
              <p className={styles.subtitle} style={{ bottom: `${SUBTITLES.bottom * 100}%` }}>
                <span>Subtitles sit here: Newsreader, never more than two lines.</span>
              </p>
            </>
          )}
          {part === "opening" && <FilmOpening story={film} t={t} />}
          {part === "closing" && <FilmClosing story={film} t={t} />}
          {safe && <SafeAreas />}
        </div>
      </div>

      <div className={styles.transport}>
        {part === "story" ? (
          <p className={styles.storyNote}>
            The story plays untouched. Only the mark sits in the corner, and subtitles near the foot of the frame.
          </p>
        ) : (
          <>
            <button
              type="button"
              className={styles.play}
              onClick={() => {
                if (t >= length) setT(0);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? "Pause" : t >= length ? "Replay" : "Play"}
            </button>
            <div className={styles.timeline}>
              <input
                type="range"
                min={0}
                max={length}
                step={0.01}
                value={t}
                onChange={(e) => {
                  setPlaying(false);
                  setT(Number(e.target.value));
                }}
                aria-label="Scrub through the sequence"
                style={{ ["--pct" as string]: `${(t / length) * 100}%` }}
              />
              <ol className={styles.beats}>
                {beats.map((b) => (
                  <li key={b.label} style={{ left: `${(b.at / length) * 100}%` }}>
                    <button
                      type="button"
                      onClick={() => {
                        setPlaying(false);
                        setT(b.at + 0.01);
                      }}
                    >
                      {b.label}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <span className={styles.clock}>
              {t.toFixed(1)}s <span>/ {length}s</span>
            </span>
          </>
        )}
        <label className={styles.safeToggle}>
          <input type="checkbox" checked={safe} onChange={(e) => setSafe(e.target.checked)} />
          Safe areas
        </label>
      </div>
    </div>
  );
}

function SafeAreas() {
  return (
    <div className={styles.safe} aria-hidden="true">
      <div className={styles.action} style={{ inset: `${SAFE.action * 100}%` }}>
        <span>Action safe</span>
      </div>
      <div className={styles.title} style={{ inset: `${SAFE.title * 100}%` }}>
        <span>Title safe</span>
      </div>
      <div
        className={styles.bugZone}
        style={{ top: `${BUG.inset.y * 100 - 1}%`, right: `${BUG.inset.x * 100 - 1}%`, width: "12%", height: `${BUG.height * 100 + 2}%` }}
      >
        <span>Mark</span>
      </div>
      <div className={styles.subZone} style={{ bottom: `${SUBTITLES.bottom * 100 - 2}%`, left: "15%", right: "15%", height: "13%" }}>
        <span>Subtitles</span>
      </div>
    </div>
  );
}
