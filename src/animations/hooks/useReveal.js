// Reusable GSAP + SplitText + ScrollTrigger reveal hooks with automatic cleanup.
// Edit reveal selectors or behavior here; timings and easings live in animations/config.js.
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../gsapSetup';
import { animConfig } from '../config';

export function useHeroDevelop(heroRef, reducedMotion) {
  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;
      const headline = heroRef.current.querySelector('[data-hero-headline]');
      if (!headline) return;

      const split = SplitText.create(headline, {
        type: 'chars, words',
        mask: 'chars',
      });

      gsap.from(split.chars, {
        yPercent: 40,
        opacity: 0.12,
        duration: animConfig.duration.heroDevelop,
        ease: animConfig.ease,
        stagger: animConfig.stagger.heroChars,
        clearProps: 'transform,opacity',
      });
    },
    { scope: heroRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );
}

export function useSectionReveals(rootRef, reducedMotion) {
  useGSAP(
    () => {
      if (reducedMotion || !rootRef.current) return;
      const root = rootRef.current;

      // 1. Section headings: masked line reveal
      const titles = root.querySelectorAll('[data-reveal-title]');
      titles.forEach((title) => {
        const split = SplitText.create(title, {
          type: 'lines',
          mask: 'lines',
        });

        gsap.from(split.lines, {
          yPercent: 100,
          opacity: 0,
          duration: animConfig.duration.titleReveal,
          ease: animConfig.ease,
          stagger: animConfig.stagger.titleLines,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: title,
            start: animConfig.trigger.revealStart,
            once: true,
          },
        });
      });

      // 2. About bio: line-by-line SplitText reveal
      const splitBlocks = root.querySelectorAll('[data-split-lines]');
      splitBlocks.forEach((block) => {
        const paragraphs = block.querySelectorAll('p');
        if (!paragraphs.length) return;
        const split = SplitText.create(paragraphs, {
          type: 'lines',
          mask: 'lines',
        });

        gsap.from(split.lines, {
          yPercent: 100,
          opacity: 0,
          duration: animConfig.duration.aboutLine,
          ease: animConfig.ease,
          stagger: animConfig.stagger.aboutLines,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: animConfig.trigger.revealStart,
            once: true,
          },
        });
      });

      // 3. Project & stack frames: clip-path wipe on entry
      const cards = root.querySelectorAll('[data-reveal-card]');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { clipPath: 'inset(0 0 100% 0)', opacity: 0.25 },
          {
            clipPath: 'inset(0 0 0% 0)',
            opacity: 1,
            duration: animConfig.duration.cardWipe,
            ease: animConfig.ease,
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: card,
              start: animConfig.trigger.revealStart,
              once: true,
            },
          }
        );
      });

      // 4. Proof, Education & Contact items: simple fade reveal
      const fadeEls = root.querySelectorAll('[data-reveal-fade]');
      fadeEls.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 16,
          duration: animConfig.duration.fadeReveal,
          ease: animConfig.ease,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: animConfig.trigger.revealStart,
            once: true,
          },
        });
      });

      // 5. Education timeline vertical rule drawn on scroll
      const timelineLines = root.querySelectorAll('[data-timeline-line]');
      timelineLines.forEach((line) => {
        const container = line.closest('section') || line.parentElement;
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: animConfig.trigger.timelineStart,
              end: animConfig.trigger.timelineEnd,
              scrub: true,
            },
          }
        );
      });

      // 6. Behind the Lens slight parallax
      const parallaxEls = root.querySelectorAll('[data-parallax]');
      parallaxEls.forEach((el) => {
        gsap.fromTo(
          el,
          { y: animConfig.parallax.lensStartY },
          {
            y: animConfig.parallax.lensEndY,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: rootRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );
}
