// About section (Expose on Paper): bio paragraphs ready for GSAP SplitText line-by-line reveal.
// Edit section layout here; bio copy lives in src/content/profile.js.
import { profile } from '../../content/profile';
import styles from './About.module.scss';

export default function About({ sectionRef }) {
  const { about } = profile.ui;

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`${styles.section} surface-paper`}
      aria-labelledby="about-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <span className="t-label-paper">{about.frame}</span>
          <h2 id="about-heading" className="t-section-title" data-reveal-title>
            {about.heading}
          </h2>
        </header>

        <div className={styles.copy} data-split-lines>
          {profile.about.map((paragraph) => (
            <p key={paragraph} className={`${styles.paragraph} t-body`}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
