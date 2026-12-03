// Entry curtain overlay: displays "Hi" (white), flips to "नमस्ते" (orangish), flips to "Welcome" (white), then lifts to reveal Hero.
// Edit flip sequence here; words live in content/profile.js and timings live in animations/config.js.
import { useEffect, useRef } from 'react';
import { gsap, useGSAP } from '../../animations/gsapSetup';
import { animConfig } from '../../animations/config';
import { profile } from '../../content/profile';
import styles from './IntroCurtain.module.scss';

export default function IntroCurtain({ reducedMotion, onReveal,onComplete }) {
  const curtainRef = useRef(null);
  const firstRef = useRef(null);
  const secondRef = useRef(null);
  const thirdRef = useRef(null);
  const { firstWord, secondWord, thirdWord } = profile.ui.intro || {};

  useEffect(() => {
    if (reducedMotion) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (
        reducedMotion ||
        !curtainRef.current ||
        !firstRef.current ||
        !secondRef.current ||
        !thirdRef.current
      ) {
        onComplete?.();
        return undefined;
      }

      const halfFlip = animConfig.duration.introFlip * 0.45;
      gsap.set([secondRef.current, thirdRef.current], { rotateX: -90, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.();
        },
      });

      tl.fromTo(
        firstRef.current,
        { y: 20, opacity: 0, rotateX: 0 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: animConfig.duration.introIn,
          ease: animConfig.ease,
        }
      )
        .to(firstRef.current, {
          rotateX: 90,
          opacity: 0,
          duration: halfFlip,
          delay: animConfig.duration.introBeat,
          ease: 'power2.in',
        })
        .fromTo(
          secondRef.current,
          { rotateX: -90, opacity: 0 },
          {
            rotateX: 0,
            opacity: 1,
            duration: halfFlip,
            ease: 'power2.out',
          }
        )
        .to(secondRef.current, {
          rotateX: 90,
          opacity: 0,
          duration: halfFlip,
          delay: animConfig.duration.introBeat,
          ease: 'power2.in',
        })
        .fromTo(
          thirdRef.current,
          { rotateX: -90, opacity: 0 },
          {
            rotateX: 0,
            opacity: 1,
            duration: halfFlip,
            ease: 'power2.out',
          }
        )
        .call(() => onReveal?.(), null, `+=${animConfig.duration.introHold}`)
        .to(curtainRef.current, {
          yPercent: -100,
          duration: animConfig.duration.introCurtain,
          ease: 'power3.inOut',
        });

      return () => {
        tl.kill();
      };
    },
    { scope: curtainRef, dependencies: [reducedMotion] }
  );

  if (reducedMotion) {
    return null;
  }

  return (
    <div
      ref={curtainRef}
      className={`${styles.curtain} surface-dark`}
      aria-hidden="true"
      data-intro-curtain
    >
      <div className={styles.frame}>
        <div className={styles.perspective}>
          <div className={styles.flipCard} data-intro-flip>
            <span ref={firstRef} className={`${styles.face} ${styles.whiteWord}`}>
              {firstWord}
            </span>
            <span ref={secondRef} className={`${styles.face} ${styles.orangeWord}`}>
              {secondWord}
            </span>
            <span ref={thirdRef} className={`${styles.face} ${styles.whiteWord}`}>
              {thirdWord}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
