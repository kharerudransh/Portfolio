// Darkroom-style scroll rail with ticks, red fill, marker and counter.
import { useRef } from 'react';
import { gsap, useGSAP } from '../../animations/gsapSetup';
import styles from './ScrollRail.module.scss';

export default function ScrollRail({ reducedMotion }) {
  const railRef = useRef(null);
  const fillRef = useRef(null);
  const markerRef = useRef(null);
  const countRef = useRef(null);

  useGSAP(
    () => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: { start: 0, end: 'max', scrub: reducedMotion ? true : 0.5 },
        onUpdate() {
          const percent = Math.round(this.progress() * 100);
          countRef.current.textContent = String(percent).padStart(2, '0');
        },
      });

      timeline
        .fromTo(fillRef.current, { scaleY: 0 }, { scaleY: 1 }, 0)
        .fromTo(markerRef.current, { top: '0%' }, { top: '100%' }, 0);

      if (!reducedMotion) {
        gsap.from(railRef.current, { opacity: 0, x: 14, duration: 0.8, delay: 0.3 });
      }
    },
    { dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <div ref={railRef} className={styles.rail} aria-hidden="true">
      <div className={styles.track}>
        <span ref={fillRef} className={styles.fill} />
        <span ref={markerRef} className={styles.marker}>
          <span ref={countRef} className={styles.count}>00</span>
        </span>
      </div>
    </div>
  );
}