// Accessible Print / Negative switch with Motion sliding indicator and ArrowLeft/ArrowRight support.
// Edit toggle behavior or keyboard shortcuts here; pill spring lives in animations/motionVariants.js.
import { useRef } from 'react';
import { motion } from 'motion/react';
import { switchPillTransition } from '../../animations/motionVariants';
import styles from './ProjectSwitch.module.scss';

export default function ProjectSwitch({
  projectId,
  mode,
  onChange,
  printLabel,
  negativeLabel,
  projectTitle,
}) {
  const printRef = useRef(null);
  const negativeRef = useRef(null);
  const pillId = `switch-pill-${projectId}`;

  const handleKeyDown = (event, targetMode) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const nextMode = targetMode === 'print' ? 'negative' : 'print';
      onChange(nextMode);
      if (nextMode === 'print') {
        printRef.current?.focus();
      } else {
        negativeRef.current?.focus();
      }
    }
  };

  return (
    <div
      className={styles.switch}
      role="group"
      aria-label={`${projectTitle} view mode`}
    >
      <button
        ref={printRef}
        type="button"
        className={`${styles.option} ${mode === 'print' ? styles.active : ''}`}
        aria-pressed={mode === 'print'}
        onClick={() => onChange('print')}
        onKeyDown={(e) => handleKeyDown(e, 'print')}
      >
        {mode === 'print' && (
          <motion.span
            layoutId={pillId}
            className={styles.activePill}
            transition={switchPillTransition}
            aria-hidden="true"
          />
        )}
        <span className={styles.optionText}>{printLabel}</span>
      </button>
      <button
        ref={negativeRef}
        type="button"
        className={`${styles.option} ${mode === 'negative' ? styles.active : ''}`}
        aria-pressed={mode === 'negative'}
        onClick={() => onChange('negative')}
        onKeyDown={(e) => handleKeyDown(e, 'negative')}
      >
        {mode === 'negative' && (
          <motion.span
            layoutId={pillId}
            className={styles.activePill}
            transition={switchPillTransition}
            aria-hidden="true"
          />
        )}
        <span className={styles.optionText}>{negativeLabel}</span>
      </button>
    </div>
  );
}
