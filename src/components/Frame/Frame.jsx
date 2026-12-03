// Contact-sheet Frame container with frame number strip, viewfinder corners, and optional desktop 3D tilt.
// Edit frame header layout or tilt sensitivity (animations/config.js) here; tone can be 'dark' or 'paper'.
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { animConfig } from '../../animations/config';
import useReducedMotion from '../../animations/hooks/useReducedMotion';
import styles from './Frame.module.scss';

export default function Frame({
  frameNumber,
  tag,
  tone = 'dark',
  tilt = false,
  className = '',
  children,
}) {
  const frameRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 220, damping: 24 });

  useEffect(() => {
    if (!tilt || reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setCanTilt(false);
      rawX.set(0);
      rawY.set(0);
      return undefined;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanTilt(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [tilt, reducedMotion, rawX, rawY]);

  const handlePointerMove = (event) => {
    if (!canTilt || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    const maxDeg = animConfig.motion.tiltMaxDeg;
    rawX.set(-normY * maxDeg * 2);
    rawY.set(normX * maxDeg * 2);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const classes = [styles.frame, styles[tone], className].filter(Boolean).join(' ');

  return (
    <motion.div
      ref={frameRef}
      className={classes}
      style={
        canTilt
          ? { rotateX, rotateY, transformPerspective: 1100 }
          : undefined
      }
      onPointerMove={canTilt ? handlePointerMove : undefined}
      onPointerLeave={canTilt ? handlePointerLeave : undefined}
    >
      {(frameNumber || tag) && (
        <div className={styles.meta}>
          {frameNumber && <span className={styles.number}>{frameNumber}</span>}
          {tag && <span className={styles.tag}>{tag}</span>}
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </motion.div>
  );
}
