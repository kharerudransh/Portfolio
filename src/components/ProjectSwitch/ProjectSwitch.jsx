// Accessible Print / Negative switch for featured project frames.
// Edit toggle behavior or keyboard shortcuts here; Motion indicator will be added in Phase 3.
import { useRef } from 'react';
import styles from './ProjectSwitch.module.scss';

export default function ProjectSwitch({
  mode,
  onChange,
  printLabel,
  negativeLabel,
  projectTitle,
}) {
  const printRef = useRef(null);
  const negativeRef = useRef(null);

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
        {printLabel}
      </button>
      <button
        ref={negativeRef}
        type="button"
        className={`${styles.option} ${mode === 'negative' ? styles.active : ''}`}
        aria-pressed={mode === 'negative'}
        onClick={() => onChange('negative')}
        onKeyDown={(e) => handleKeyDown(e, 'negative')}
      >
        {negativeLabel}
      </button>
    </div>
  );
}
