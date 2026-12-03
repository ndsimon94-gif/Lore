import type { Metadata } from "next";
import { BUG, CLOSING, OPENING, SAFE, SUBTITLES, recordLabel } from "@/brand/film";
import { FilmPreview } from "@/components/brand/FilmPreview";
import { Wordmark } from "@/components/film/Wordmark";
import { getAllStories } from "@/lib/stories";
import styles from "./brand.module.css";

export const metadata: Metadata = {
  title: "Identity",
  description: "How LORE looks, and how every LORE film opens and closes. A working document.",
  robots: { index: false },
};

const COLOURS = [
  { name: "Paper", hex: "#f2ebdf", role: "The ground of the site", ink: "dark" },
  { name: "Paper, aged", hex: "#ddd0bb", role: "Land on maps, quiet panels", ink: "dark" },
  { name: "Ink", hex: "#1d1914", role: "Text, the wordmark on paper", ink: "light" },
  { name: "Night", hex: "#13100d", role: "Films, cinematic sections", ink: "light" },
  { name: "Ember", hex: "#d9a36a", role: "Light in the dark: record numbers, progress", ink: "dark" },
  { name: "Clay", hex: "#9c4f35", role: "The one accent on paper: markers, emphasis", ink: "light" },
  { name: "Ochre", hex: "#b08548", role: "Secondary warmth", ink: "dark" },
  { name: "Moss", hex: "#4a5541", role: "Shared openly", ink: "light" },
  { name: "River", hex: "#4f5f63", role: "Cool counterweight", ink: "light" },
];

export default function BrandPage() {
  const stories = getAllStories().map((s) => ({ film: s, image: s.still ?? s.thumbnail }));

  return (
    <>
      <section className={`wrap ${styles.hero}`}>
        <p className="label label-rule">The LORE identity · working document</p>
        <h1 className={`display ${styles.title}`}>
          How LORE looks, and how <em>every film begins and ends.</em>
        </h1>
        <p className={styles.intro}>
          The storytellers are the heart of every film, and they will be filmed in every kind of room, light and camera. The identity is what holds them together:
          a few quiet things, done exactly the same way every time.
        </p>
      </section>

      {/* ───────── Wordmark ───────── */}
      <section className={`wrap ${styles.block}`}>
        <div className={styles.blockHead}>
          <p className="label">01</p>
          <h2 className="display h2">The wordmark</h2>
        </div>
        <div className={styles.marks}>
          <figure className={`${styles.markTile} ${styles.onPaper}`}>
            <Wordmark className={styles.markBig} />
            <figcaption>On paper — Ink</figcaption>
          </figure>
          <figure className={`${styles.markTile} ${styles.onNight}`}>
            <div className={styles.lockup}>
              <Wordmark className={styles.markBig} />
              <span>Living Oral Record Exchange</span>
            </div>
            <figcaption>On night — with the expanded name</figcaption>
          </figure>
        </div>
        <div className={styles.notes}>
          <p>
            <strong>Cormorant Garamond capitals, widely spaced.</strong> LORE is a word, not a symbol, so the mark is simply the word, set with care.
          </p>
          <p>
            <strong>The italic O is the one gesture.</strong> A breath, an open mouth, a circle of people around a fire. It is the only flourish in the identity, so it is never
            repeated anywhere else.
          </p>
          <p>
            <strong>Give it room.</strong> Keep clear space of at least the height of the O on every side. In films it is never smaller than 2% of the frame’s height.
          </p>
        </div>
      </section>

      {/* ───────── Colour & type ───────── */}
      <section className={`wrap ${styles.block}`}>
        <div className={styles.blockHead}>
          <p className="label">02</p>
          <h2 className="display h2">Colour</h2>
        </div>
        <ul className={styles.swatches}>
          {COLOURS.map((c) => (
            <li key={c.name} style={{ background: c.hex }} data-ink={c.ink}>
              <span className={styles.swName}>{c.name}</span>
              <span className={styles.swHex}>{c.hex}</span>
              <span className={styles.swRole}>{c.role}</span>
            </li>
          ))}
        </ul>
        <p className={styles.aside}>Earth and firelight, nothing saturated. Clay and Ember are used sparingly — a single accent in any view.</p>
      </section>

      <section className={`wrap ${styles.block}`}>
        <div className={styles.blockHead}>
          <p className="label">03</p>
          <h2 className="display h2">Type</h2>
        </div>
        <div className={styles.type}>
          <div>
            <p className="label">Display · Cormorant Garamond</p>
            <p className={styles.specDisplay}>The Night the River Spoke</p>
            <p className={styles.use}>Titles, the wordmark, the voice of the site.</p>
          </div>
          <div>
            <p className="label">Reading · Newsreader</p>
            <p className={styles.specRead}>For as long as people have gathered together, we have told each other stories.</p>
            <p className={styles.use}>Body text, transcripts — and every subtitle.</p>
          </div>
          <div>
            <p className="label">Labels · Instrument Sans</p>
            <p className={styles.specLabel}>Record 0007 · Arkhangai steppe · Told in Mongolian</p>
            <p className={styles.use}>Catalogue details, small and tracked, like an archive label.</p>
          </div>
        </div>
      </section>

      {/* ───────── Films ───────── */}
      <section className={`dark ${styles.films}`}>
        <div className="wrap">
          <div className={styles.blockHead}>
            <p className="label">04</p>
            <h2 className="display h2">Every film, the same way</h2>
          </div>
          <p className={styles.filmIntro}>
            One storyteller, one camera, one story — and around it, the same opening, the same mark, the same subtitles and the same closing. Watch them below, for any story in
            the archive.
          </p>

          <FilmPreview stories={stories} />

          <div className={styles.specs}>
            <article>
              <p className="label">The opening · {OPENING.duration} seconds</p>
              <h3>An ember, the word, the story’s name</h3>
              <p>
                Darkness, then a single warm light. LORE gathers out of wide-spaced letters. Then the title card: the record number, the title (and its original-language title),
                who tells it, where it comes from and the language it is told in. Viewers on the site can skip it.
              </p>
              <ol className={styles.beatList}>
                {OPENING.beats.map((b) => (
                  <li key={b.label}>
                    <span>{b.at.toFixed(1)}s</span>
                    {b.label}
                  </li>
                ))}
              </ol>
            </article>
            <article>
              <p className="label">The closing · {CLOSING.duration} seconds</p>
              <h3>Who told it, who helped, whose it is</h3>
              <p>
                The picture rests and fades. The storyteller’s name stays on screen long enough to be read. Then the people who recorded, translated and subtitled it — and one
                line that every film ends with: <em>This story remains in the care of the people who carry it.</em>
              </p>
              <ol className={styles.beatList}>
                {CLOSING.beats.map((b) => (
                  <li key={b.label}>
                    <span>{b.at.toFixed(1)}s</span>
                    {b.label}
                  </li>
                ))}
              </ol>
            </article>
            <article>
              <p className="label">The mark</p>
              <h3>Small, top right, barely there</h3>
              <p>
                The wordmark sits in the top-right corner, {Math.round(BUG.inset.x * 100)}% in from the edges, about {(BUG.height * 100).toFixed(1)}% of the frame’s height, at{" "}
                {Math.round(BUG.opacity * 100)}% opacity. It arrives {BUG.delay} seconds into the story and leaves just before the end. Top right keeps it clear of subtitles at the foot of
                the frame and of a face framed in the centre.
              </p>
            </article>
            <article>
              <p className="label">Subtitles</p>
              <h3>Set to be read, not noticed</h3>
              <p>
                Newsreader, on a soft dark band, centred, at most {SUBTITLES.maxLines} lines of about {SUBTITLES.maxCharsPerLine} characters. The original language is always
                available, alongside English and any other translations. All text stays inside the title-safe area ({Math.round(SAFE.title * 100)}% from each edge).
              </p>
            </article>
            <article>
              <p className="label">The record number</p>
              <h3 className={styles.lining}>{recordLabel(1)}</h3>
              <p>
                Every story is given a number when it enters the archive, like an accession number in a library. It appears on the title card, at the very end of the film, on
                the story page and beneath the player. It is never reused.
              </p>
            </article>
            <article>
              <p className="label">The frame</p>
              <h3>No border on the picture</h3>
              <p>
                Recordings will come from every kind of camera, so nothing is drawn around the picture itself: a border would shrink the storyteller and look strange on a
                television or YouTube. The consistency lives in the opening, the closing and the mark. On the LORE site, each film sits in a quiet archival mount — the catalogue
                line beneath the player.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ───────── Still to decide ───────── */}
      <section className={`wrap ${styles.block}`}>
        <div className={styles.blockHead}>
          <p className="label">05</p>
          <h2 className="display h2">Still to decide</h2>
        </div>
        <ul className={styles.open}>
          <li>
            <strong>Sound.</strong> Should the opening have a sound — a single sustained note, a breath, the crackle of a fire — or open in silence?
          </li>
          <li>
            <strong>Short and vertical versions.</strong> Social clips (9:16) probably need a 2–3 second opening and a one-card ending.
          </li>
          <li>
            <strong>The address.</strong> Once LORE has a domain, it belongs on the last card of every film.
          </li>
          <li>
            <strong>Burned-in or added by the player.</strong> On the LORE site the opening and closing are added as the film plays, from the story’s own details. Copies for
            YouTube and elsewhere need them rendered into the video file — from these same designs.
          </li>
          <li>
            <strong>Whether the wordmark stays purely typographic,</strong> or gains a small companion mark for places a word won’t fit (a profile picture, a favicon).
          </li>
        </ul>
      </section>
    </>
  );
}
