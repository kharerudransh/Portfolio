// Hero section (Expose): identity, headline, CTAs, and interactive Exposure Reel above the 3D WebGL aperture scene.
// Edit Hero layout here; copy lives in src/content/profile.js and project reel items come from src/content/projects.js.
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profile } from '../../content/profile';
import { featuredProjects } from '../../content/projects';
import { switchPanelVariants } from '../../animations/motionVariants';
import useReducedMotion from '../../animations/hooks/useReducedMotion';
import Button from '../../components/Button/Button';
import Frame from '../../components/Frame/Frame';
import styles from './Hero.module.scss';

const HeroScene = lazy(() => import('../../three/HeroScene'));

export default function Hero({ sectionRef, introDone = true, onNavigate }) {
  const localRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { hero } = profile.ui;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const setRefs = (el) => {
    localRef.current = el;
    if (typeof sectionRef === 'function') sectionRef(el);
    else if (sectionRef) sectionRef.current = el;
  };

  useEffect(() => {
    if (reducedMotion || !introDone || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredProjects.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, introDone, isPaused]);

  const handleWorkClick = (event, target = '#work') => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(target);
  };

  const activeProject = featuredProjects[activeIndex];
  const fallbackWash = <div className={styles.safelightWash} aria-hidden="true" />;

  return (
    <section
      id="top"
      ref={setRefs}
      className={`${styles.hero} surface-dark`}
      aria-labelledby="hero-headline"
    >
      {reducedMotion ? (
        fallbackWash
      ) : (
        <Suspense fallback={fallbackWash}>
          <HeroScene
            containerRef={localRef}
            reducedMotion={reducedMotion}
            fallback={fallbackWash}
          />
        </Suspense>
      )}

      <div className={`container ${styles.inner}`}>
        <div className={styles.topMeta}>
          <span className={styles.statusPill}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>{hero.statusText}</span>
          </span>
        </div>

        <div className={styles.grid}>
          <div className={styles.copyCol}>
            <div className={styles.identity}>
              <p className={styles.name}>{profile.name}</p>
              <p className={styles.role}>{profile.role}</p>
            </div>

            <h1 id="hero-headline" className={`${styles.headline} t-hero`} data-hero-headline>
              {profile.headline}
            </h1>

            <p className={`${styles.subline} t-body`}>{profile.subline}</p>

            <div className={styles.actions}>
              <Button href="#work" variant="primary" onClick={(e) => handleWorkClick(e, '#work')}>
                {hero.ctaWork}
              </Button>
              <Button href={`mailto:${profile.email}`} variant="secondary">
                {hero.ctaEmail}
              </Button>
              {profile.resumeUrl && (
                <Button href={profile.resumeUrl} variant="ghost" external>
                  {hero.ctaResume}
                </Button>
              )}
            </div>
          </div>

          <div
            className={styles.reelCol}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <Frame
              frameNumber={hero.reelLabel}
              tag={activeProject.frame}
              tone="dark"
              tilt
              className={styles.reelFrame}
            >
              <div className={styles.reticle} aria-hidden="true">
                <span className={styles.reticleRing} />
                <span className={styles.reticleCross} />
              </div>

              <div className={styles.reelStage}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeProject.id}
                    className={styles.reelBody}
                    variants={switchPanelVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <p className={styles.reelTitle}>{activeProject.title}</p>
                    <p className={styles.reelSubtitle}>{activeProject.subtitle}</p>
                    <ul className={styles.reelStack}>
                      {activeProject.stack.slice(0, 4).map((tech) => (
                        <li key={tech} className={styles.reelTag}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`#project-${activeProject.id}`}
                      className={styles.reelLink}
                      onClick={(e) => handleWorkClick(e, `#project-${activeProject.id}`)}
                    >
                      {hero.reelAction}
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={styles.reelTabs} role="group" aria-label="Featured projects preview">
                {featuredProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    className={`${styles.reelTab} ${idx === activeIndex ? styles.reelTabActive : ''}`}
                    aria-pressed={idx === activeIndex}
                    onClick={() => setActiveIndex(idx)}
                  >
                    {project.frame}
                  </button>
                ))}
              </div>
            </Frame>
          </div>
        </div>

        <a
          href="#work"
          className={styles.scrollCue}
          onClick={(e) => handleWorkClick(e, '#work')}
        >
          <motion.span
            className={styles.scrollLine}
            animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          <span>{hero.scrollCue}</span>
        </a>
      </div>
    </section>
  );
}
