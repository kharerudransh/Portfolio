// Top-level section order and smooth-scroll / GSAP reveal wiring for "The Darkroom".
// Edit section sequence here; all text and project data live in src/content/*.js.
import { useRef } from 'react';
import { MotionConfig } from 'motion/react';
import { profile } from './content/profile';
import { featuredProjects } from './content/projects';
import useReducedMotion from './animations/hooks/useReducedMotion';
import useSmoothScroll from './animations/hooks/useSmoothScroll';
import { useHeroDevelop, useSectionReveals } from './animations/hooks/useReveal';
import Menu from './components/Menu/Menu';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import FeaturedWork from './sections/FeaturedWork/FeaturedWork';
import Archive from './sections/Archive/Archive';
import Proof from './sections/Proof/Proof';
import Education from './sections/Education/Education';
import Lens from './sections/Lens/Lens';
import Contact from './sections/Contact/Contact';

export default function App() {
  const appRef = useRef(null);
  const heroRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll(reducedMotion);

  useHeroDevelop(heroRef, reducedMotion);
  useSectionReveals(appRef, reducedMotion);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={appRef}>
        <a href="#main-content" className="skip-link">
          {profile.ui.skipToContent}
        </a>
        <Menu onNavigate={scrollTo} />
        <main id="main-content">
          <Hero sectionRef={heroRef} onNavigate={scrollTo} />
          <About />
          <FeaturedWork projects={featuredProjects} />
          <Archive />
          <Proof />
          <Education />
          <Lens />
        </main>
        <Contact />
      </div>
    </MotionConfig>
  );
}
