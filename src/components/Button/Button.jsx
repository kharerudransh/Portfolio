// Reusable action Button/Link with subtle desktop magnetic pull; omits rendering if href/onClick missing.
// Edit variants (primary, secondary, ghost) in Button.module.scss; magnetic range lives in animations/config.js.
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { animConfig } from '../../animations/config';
import useReducedMotion from '../../animations/hooks/useReducedMotion';
import styles from './Button.module.scss';

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  external = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const elRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [canMagnet, setCanMagnet] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20 });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setCanMagnet(false);
      rawX.set(0);
      rawY.set(0);
      return undefined;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanMagnet(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [reducedMotion, rawX, rawY]);

  if (!href && !onClick) {
    return null;
  }

  const handlePointerMove = (event) => {
    if (!canMagnet || !elRef.current) return;
    const rect = elRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    const maxPx = animConfig.motion.magneticMaxPx;
    rawX.set(normX * maxPx * 2);
    rawY.set(normY * maxPx * 2);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');
  const motionStyle = canMagnet ? { x, y } : undefined;

  if (href) {
    return (
      <motion.a
        ref={elRef}
        href={href}
        onClick={onClick}
        className={classes}
        style={motionStyle}
        onPointerMove={canMagnet ? handlePointerMove : undefined}
        onPointerLeave={canMagnet ? handlePointerLeave : undefined}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={elRef}
      type={type}
      onClick={onClick}
      className={classes}
      style={motionStyle}
      onPointerMove={canMagnet ? handlePointerMove : undefined}
      onPointerLeave={canMagnet ? handlePointerLeave : undefined}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
