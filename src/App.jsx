// Top-level section order, entry flip intro, smooth-scroll, and GSAP reveal wiring.
// Edit section sequence here; all text and project data live in src/content/*.js.
import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { profile } from './content/profile';
import { featuredProjects } from './content/projects';
import useReducedMotion from './animations/hooks/useReducedMotion';
import useSmoothScroll from './animations/hooks/useSmoothScroll';
import { useHeroDevelop, useSectionReveals } from './animations/hooks/useReveal';
import IntroCurtain from './components/IntroCurtain/IntroCurtain';
import Menu from './components/Menu/Menu';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import FeaturedWork from './sections/FeaturedWork/FeaturedWork';
import Archive from './sections/Archive/Archive';
import Education from './sections/Education/Education';
import Contact from './sections/Contact/Contact';
import ScrollRail from './components/ScrollRail/ScrollRail';

export default function App() {
  const appRef = useRef(null);
  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(() => reducedMotion);
  const [heroReady, setHeroReady] = useState(() => reducedMotion);
  const { scrollTo } = useSmoothScroll(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setIntroDone(true);
    }
  }, [reducedMotion]);

  useHeroDevelop(heroRef, reducedMotion, heroReady);
  useSectionReveals(appRef, reducedMotion);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={appRef}>
        {!introDone && (
          <IntroCurtain
            reducedMotion={reducedMotion}
            onReveal={() => setHeroReady(true)}
            onComplete={() => setIntroDone(true)}
          />
        )}
        <a href="#main-content" className="skip-link">
          {profile.ui.skipToContent}
        </a>
        <Menu onNavigate={scrollTo} />
        <ScrollRail reducedMotion={reducedMotion} />
        <main id="main-content">
          <Hero sectionRef={heroRef} onNavigate={scrollTo} />
          <FeaturedWork projects={featuredProjects} />
          <About />
          <Archive />
          <Education />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
