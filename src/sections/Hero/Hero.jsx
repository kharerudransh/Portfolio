// Hero section (Expose): identity, headline, and CTAs above the lazy-loaded Three.js shader canvas.
// Edit Hero layout here; copy lives in src/content/profile.js and shader lives in src/three/HeroScene.jsx.
import { Suspense, lazy, useRef } from 'react';
import { profile } from '../../content/profile';
import useReducedMotion from '../../animations/hooks/useReducedMotion';
import Button from '../../components/Button/Button';
import styles from './Hero.module.scss';

const HeroScene = lazy(() => import('../../three/HeroScene'));

export default function Hero({ sectionRef, onNavigate }) {
  const localRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { hero } = profile.ui;

  const setRefs = (el) => {
    localRef.current = el;
    if (typeof sectionRef === 'function') sectionRef(el);
    else if (sectionRef) sectionRef.current = el;
  };

  const handleWorkClick = (event) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('#work');
  };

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
          <span className="t-label">{hero.frame}</span>
        </div>

        <div className={styles.identity}>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.role}>{profile.role}</p>
        </div>

        <h1 id="hero-headline" className={`${styles.headline} t-hero`} data-hero-headline>
          {profile.headline}
        </h1>

        <p className={`${styles.subline} t-body`}>{profile.subline}</p>

        <div className={styles.actions}>
          <Button href="#work" variant="primary" onClick={handleWorkClick}>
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
    </section>
  );
}
