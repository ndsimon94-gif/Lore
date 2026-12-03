import { BUG } from "@/brand/film";
import styles from "./Film.module.css";
import { Wordmark } from "./Wordmark";

/** The small LORE mark that stays in the corner while a story plays. */
export function FilmBug({ opacity = BUG.opacity }: { opacity?: number }) {
  return (
    <div
      className={styles.bug}
      style={{
        top: `${BUG.inset.y * 100}%`,
        right: `${BUG.inset.x * 100}%`,
        // Cap height ≈ 0.68 × font size for Cormorant capitals.
        fontSize: `max(${((BUG.height / 0.68) * 100).toFixed(2)}cqh, 8px)`,
        opacity,
      }}
      aria-hidden="true"
    >
      <Wordmark />
    </div>
  );
}
