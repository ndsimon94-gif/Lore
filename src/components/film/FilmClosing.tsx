import { CLOSING, envelope, ramp, recordLabel } from "@/brand/film";
import styles from "./Film.module.css";
import type { FilmStory } from "./types";
import { Wordmark } from "./Wordmark";

/**
 * The closing of every LORE film, drawn at time `t` (seconds).
 *
 *   0.0  The picture rests and fades to darkness.
 *   1.0  Who told the story, and where it comes from.
 *   5.2  Credits, and a line on who the story belongs to.
 *   9.0  LORE, and the promise of the archive.
 */
export function FilmClosing({ story, t }: { story: FilmStory; t: number }) {
  const told = (a: number, b: number) => envelope(t, a, b, 4.6, 5.2);
  const cred = (a: number, b: number) => envelope(t, a, b, 8.2, 8.8);
  const end = (a: number, b: number) => envelope(t, a, b, 11.2, CLOSING.duration);
  const credits = story.credits ?? [];

  return (
    <div className={styles.screen} style={{ opacity: ramp(t, 0, 1.2) }} aria-hidden="true">
      <div className={styles.ember} style={{ opacity: end(8.8, 10.4) * 0.8 }} />

      <div className={styles.center}>
        <p className={styles.record} style={{ opacity: told(1.0, 2.0) }}>
          Told by
        </p>
        <p className={styles.closingName} style={{ opacity: told(1.3, 2.4) }}>
          {story.storyteller}
        </p>
        <p className={styles.where} style={{ opacity: told(1.8, 2.8) }}>
          {story.community}
          <span className={styles.dot}>·</span>
          {story.place}, {story.country}
        </p>
      </div>

      <div className={styles.center}>
        <dl className={styles.credits}>
          {credits.map((c, i) => (
            <div key={c.role} style={{ opacity: cred(5.2 + i * 0.25, 6.2 + i * 0.25) }}>
              <dt>{c.role}</dt>
              <dd>{c.name}</dd>
            </div>
          ))}
        </dl>
        <p className={styles.care} style={{ opacity: cred(6.2, 7.2) }}>
          This story remains in the care of the people who carry it.
        </p>
      </div>

      <div className={styles.center}>
        <Wordmark className={styles.wordmarkEnd} style={{ opacity: end(9.0, 10.2) }} />
        <p className={styles.tagline} style={{ opacity: end(9.6, 10.6) }}>
          A home for the stories that outlive us.
        </p>
        <p className={styles.recordSmall} style={{ opacity: end(10.0, 11.0) }}>
          {recordLabel(story.record)}
        </p>
      </div>
    </div>
  );
}
