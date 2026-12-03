// Hero section (Paper photographic print) + fixed darkroom perimeter frame, tick marks, and scroll progress bar.
// Edit Hero composition here; copy lives in src/content/profile.js and silhouette in src/assets/images/silhouette.webp.
import { useEffect, useRef } from 'react';
import { profile } from '../../content/profile';
import silhouetteImg from '../../assets/images/silhouette.webp';
import Button from '../../components/Button/Button';
import styles from './Hero.module.scss';

export default function Hero({ sectionRef, onNavigate }) {
  const localRef = useRef(null);
  const progressRef = useRef(null);
  const { hero } = profile.ui;

  const setRefs = (el) => {
    localRef.current = el;
    if (typeof sectionRef === 'function') sectionRef(el);
    else if (sectionRef) sectionRef.current = el;
  };

  useEffect(() => {
    const updateProgress = () => {
      if (!progressRef.current) return;
      const doc = document.documentElement;
      const scrollable = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(1, Math.max(0.06, window.scrollY / scrollable));
      progressRef.current.style.transform = `scaleX(${ratio})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleWorkClick = (event) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('#work');
  };

  return (
    <>
      <div className={styles.fixedChrome} aria-hidden="true">
        <div className={styles.chromeFrame}>
          <span className={styles.tickTopLeft} />
          <span className={styles.tickTopCenter} />
          <span className={styles.tickTopRight} />
          <span className={styles.tickLeft} />
          <span className={styles.tickRight} />
          <span className={styles.cornerBL} />
          <span className={styles.cornerBR} />
        </div>

        <div className={styles.bottomHud}>
          <span className={styles.hudLabel}>{hero.frameLabel}</span>
          <div className={styles.progressTrack}>
            <span ref={progressRef} className={styles.progressFill} />
          </div>
        </div>
      </div>

      <section
        id="top"
        ref={setRefs}
        className={`${styles.hero} surface-paper`}
        aria-labelledby="hero-display"
      >
        <div className={styles.grainOverlay} aria-hidden="true" />

        <div className={styles.contentWrap}>
          <div className={styles.upperRow}>
            <div className={styles.leftBlock}>
              <p className={styles.leadStatement} data-hero-contrast>
                {profile.headline}
              </p>
              <p className={styles.subline} data-hero-contrast>
                {profile.subline}
              </p>
            </div>

            <div className={styles.actions} data-hero-contrast>
              <Button href="#work" variant="primary" onClick={handleWorkClick}>
                {hero.ctaWork}
              </Button>
              <Button href={`mailto:${profile.email}`} variant="paperSecondary">
                {hero.ctaEmail}
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.visualStage}>
          <div className={styles.silhouetteWrap} data-hero-silhouette>
            <img
              src={silhouetteImg}
              alt={hero.silhouetteAlt}
              className={styles.silhouette}
            />
          </div>

          <h1 id="hero-display" className={styles.displayWord} data-hero-contrast>
            {hero.displayWord}
          </h1>
        </div>
      </section>
    </>
  );
}
