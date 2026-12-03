import { envelope, OPENING, ramp, recordLabel } from "@/brand/film";
import styles from "./Film.module.css";
import type { FilmStory } from "./types";
import { Wordmark } from "./Wordmark";

/**
 * The opening of every LORE film, drawn at time `t` (seconds).
 *
 *   0.0  Darkness, then a single ember of warm light.
 *   0.8  LORE gathers out of wide-spaced letters.
 *   4.0  The title card: record number, title, storyteller, place, language.
 *   7.2  Everything settles away and the film begins.
 */
export function FilmOpening({ story, t }: { story: FilmStory; t: number }) {
  const out = 1 - ramp(t, 7.4, OPENING.duration);
  const card = (a: number, b: number) => envelope(t, a, b, 7.0, 7.7);
  const rise = (a: number, b: number) => `translateY(${((1 - ramp(t, a, b)) * 0.9).toFixed(3)}cqw)`;
  const lang = story.language;
  const told = lang.code === "en" ? "Told in English" : `Told in ${lang.name}${lang.endonym && lang.endonym !== lang.name ? ` · ${lang.endonym}` : ""}`;

  return (
    <div className={styles.screen} style={{ opacity: out }} aria-hidden="true">
      <div className={styles.ember} style={{ opacity: envelope(t, 0.4, 3.0, 6.4, 8.0) * 0.9, transform: `translate(-50%, -50%) scale(${0.6 + ramp(t, 0.4, 4) * 0.5})` }} />

      {/* LORE gathers */}
      <div className={styles.center}>
        <Wordmark
          className={styles.wordmarkLarge}
          style={{
            opacity: envelope(t, 0.8, 2.4, 3.4, 4.0),
            letterSpacing: `${(0.62 - ramp(t, 0.8, 3.4) * 0.32).toFixed(3)}em`,
            marginRight: `${-(0.62 - ramp(t, 0.8, 3.4) * 0.32).toFixed(3)}em`,
            filter: `blur(${((1 - ramp(t, 0.8, 2.6)) * 0.5).toFixed(3)}cqw)`,
          }}
        />
        <p className={styles.expanded} style={{ opacity: envelope(t, 2.0, 3.0, 3.4, 4.0) }}>
          Living Oral Record Exchange
        </p>
      </div>

      {/* Title card */}
      <div className={styles.titleCard}>
        <p className={styles.record} style={{ opacity: card(4.0, 4.8) }}>
          {recordLabel(story.record)}
        </p>
        <h2 className={styles.title} style={{ opacity: card(4.3, 5.3), transform: rise(4.3, 5.6) }}>
          {story.title}
        </h2>
        {story.originalTitle && (
          <p className={styles.originalTitle} lang={lang.code} style={{ opacity: card(4.8, 5.8) }}>
            {story.originalTitle}
          </p>
        )}
        <span className={styles.rule} style={{ transform: `scaleX(${ramp(t, 4.6, 6.0)})`, opacity: card(4.6, 5.2) }} />
        <p className={styles.teller} style={{ opacity: card(5.1, 6.1) }}>
          Told by <strong>{story.storyteller}</strong>
        </p>
        <p className={styles.where} style={{ opacity: card(5.4, 6.4) }}>
          <span>
            {story.place}, {story.country}
          </span>
          <span className={styles.dot}>·</span>
          <span className={styles.lang}>{told}</span>
        </p>
      </div>
    </div>
  );
}
