// Archive section (Develop Archive): smaller frames for Perplexity-FullStack and Moodify.
// Edit archive grid layout here; project entries live in src/content/projects.js.
import { profile } from '../../content/profile';
import { archiveProjects } from '../../content/projects';
import Frame from '../../components/Frame/Frame';
import Button from '../../components/Button/Button';
import styles from './Archive.module.scss';

export default function Archive({ sectionRef }) {
  const { archive } = profile.ui;

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} surface-dark`}
      aria-labelledby="archive-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <span className="t-label">{archive.frame}</span>
          <h2 id="archive-heading" className="t-section-title" data-reveal-title>
            {archive.heading}
          </h2>
        </header>

        <div className={styles.grid}>
          {archiveProjects.map((project) => (
            <article
              key={project.id}
              className={styles.card}
              aria-labelledby={`archive-${project.id}`}
              data-reveal-card
            >
              <Frame
                frameNumber={project.frame}
                tag={project.subtitle}
                tone="dark"
                tilt
                className={styles.frame}
              >
                <div className={styles.cardBody}>
                  <div className={styles.titleBlock}>
                    <h3 id={`archive-${project.id}`} className="t-frame-title">
                      {project.title}
                    </h3>
                    <p className={styles.subtitle}>{project.subtitle}</p>
                  </div>

                  <ul className={styles.highlights}>
                    {project.highlights.map((item) => (
                      <li key={item} className={styles.highlightItem}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <ul className={styles.stackList}>
                    {project.stack.map((tech) => (
                      <li key={tech} className={styles.stackTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.links}>
                    <Button href={project.demoUrl} variant="primary" external>
                      {archive.demoLabel}
                    </Button>
                    <Button href={project.codeUrl} variant="secondary" external>
                      {archive.codeLabel}
                    </Button>
                  </div>
                </div>
              </Frame>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
