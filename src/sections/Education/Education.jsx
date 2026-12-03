// Education section (Fix on Paper): contact-sheet academic timeline with scroll-drawn vertical rule.
// Edit timeline layout here; academic entries live in src/content/education.js.
import { profile } from '../../content/profile';
import { educationEntries } from '../../content/education';
import Frame from '../../components/Frame/Frame';
import styles from './Education.module.scss';

export default function Education({ sectionRef }) {
  const { education } = profile.ui;

  return (
    <section
      id="education"
      ref={sectionRef}
      className={`${styles.section} surface-paper`}
      aria-labelledby="education-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <span className="t-label-paper">{education.frame}</span>
          <h2 id="education-heading" className="t-section-title" data-reveal-title>
            {education.heading}
          </h2>
        </header>

        <div className={styles.timeline}>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.line} data-timeline-line />
          </div>

          <ol className={styles.list}>
            {educationEntries.map((entry) => (
              <li key={entry.id} className={styles.item} data-reveal-fade>
                <span className={styles.marker} aria-hidden="true" />
                <Frame
                  frameNumber={entry.frame}
                  tag={entry.period}
                  tone="paper"
                  className={styles.frame}
                >
                  <div className={styles.entryBody}>
                    <div className={styles.entryMain}>
                      <h3 className={`${styles.degree} t-frame-title`}>{entry.degree}</h3>
                      <p className={styles.institution}>{entry.institution}</p>
                    </div>
                  </div>
                </Frame>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
