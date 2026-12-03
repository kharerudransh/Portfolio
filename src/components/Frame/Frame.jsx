// Contact-sheet Frame container with frame number strip and viewfinder corners.
// Edit frame header layout or corner markup here; surface tone can be 'dark' or 'paper'.
import styles from './Frame.module.scss';

export default function Frame({
  frameNumber,
  tag,
  tone = 'dark',
  className = '',
  children,
}) {
  const classes = [styles.frame, styles[tone], className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {(frameNumber || tag) && (
        <div className={styles.meta}>
          {frameNumber && <span className={styles.number}>{frameNumber}</span>}
          {tag && <span className={styles.tag}>{tag}</span>}
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </div>
  );
}
