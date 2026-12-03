// FeaturedWork section (Develop): renders featured projects vertically with Print / Negative switches.
// Edit project card layout here; project facts live in src/content/projects.js.
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profile } from '../../content/profile';
import { featuredProjects } from '../../content/projects';
import { switchPanelVariants } from '../../animations/motionVariants';
import Frame from '../../components/Frame/Frame';
import Button from '../../components/Button/Button';
import ProjectSwitch from '../../components/ProjectSwitch/ProjectSwitch';
import FlowDiagram from '../../components/FlowDiagram/FlowDiagram';
import styles from './FeaturedWork.module.scss';

export default function FeaturedWork({ projects = featuredProjects, sectionRef }) {
  const { featuredWork } = profile.ui;
  const [modes, setModes] = useState(() =>
    Object.fromEntries(projects.map((p) => [p.id, 'print']))
  );

  const setProjectMode = (id, nextMode) => {
    setModes((prev) => ({ ...prev, [id]: nextMode }));
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className={`${styles.section} surface-dark`}
      aria-labelledby="featured-work-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <span className="t-label">{featuredWork.frame}</span>
          <h2 id="featured-work-heading" className="t-section-title" data-reveal-title>
            {featuredWork.heading}
          </h2>
        </header>

        <div className={styles.list}>
          {projects.map((project) => {
            const mode = modes[project.id] || 'print';

            return (
              <article
                key={project.id}
                aria-labelledby={`project-${project.id}`}
                data-reveal-card
              >
                <Frame frameNumber={project.frame} tag={project.subtitle} tone="dark" tilt>
                  <div className={styles.cardTop}>
                    <div className={styles.titleBlock}>
                      <h3 id={`project-${project.id}`} className="t-frame-title">
                        {project.title}
                      </h3>
                      <p className={styles.subtitle}>{project.subtitle}</p>
                    </div>

                    <div className={styles.controls}>
                      <ProjectSwitch
                        projectId={project.id}
                        mode={mode}
                        onChange={(nextMode) => setProjectMode(project.id, nextMode)}
                        printLabel={featuredWork.printLabel}
                        negativeLabel={featuredWork.negativeLabel}
                        projectTitle={project.title}
                      />
                    </div>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {mode === 'print' ? (
                      <motion.div
                        key="print"
                        className={styles.printView}
                        variants={switchPanelVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <div className={styles.plate}>
                          {project.screenshot ? (
                            <img
                              src={project.screenshot}
                              alt={`${project.title} — ${project.subtitle}`}
                              className={styles.screenshot}
                              loading="lazy"
                            />
                          ) : (
                            <div className={styles.plateFallback}>
                              <span className={styles.plateFrame}>{project.frame}</span>
                              <span className={styles.plateLabel}>
                                {featuredWork.screenshotEmptyTitle}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className={styles.details}>
                          <p className={`${styles.summary} t-body`}>{project.summary}</p>

                          <div className={styles.highlightsBlock}>
                            <p className={styles.blockLabel}>
                              {featuredWork.highlightsLabel}
                            </p>
                            <ul className={styles.highlights}>
                              {project.highlights.map((item) => (
                                <li key={item} className={styles.highlightItem}>
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="negative"
                        variants={switchPanelVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <FlowDiagram
                          flow={project.flow}
                          stack={project.stack}
                          flowLabel={featuredWork.flowLabel}
                          stackLabel={featuredWork.stackLabel}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className={styles.cardFooter}>
                    <div className={styles.links}>
                      <Button href={project.demoUrl} variant="primary" external>
                        {featuredWork.demoLabel}
                      </Button>
                      <Button href={project.codeUrl} variant="secondary" external>
                        {featuredWork.codeLabel}
                      </Button>
                    </div>
                  </div>
                </Frame>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
