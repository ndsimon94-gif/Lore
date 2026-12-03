import type { CSSProperties } from "react";
import styles from "./Film.module.css";

/** The LORE wordmark as it appears in films: display capitals with an italic O. */
export function Wordmark({ style, className = "" }: { style?: CSSProperties; className?: string }) {
  return (
    <span className={`${styles.wordmark} ${className}`} style={style} aria-label="LORE">
      <span aria-hidden="true">
        L<span className={styles.o}>O</span>RE
      </span>
    </span>
  );
}
