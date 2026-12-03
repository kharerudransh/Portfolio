// Lazy-loaded scaled 1280x800 desktop iframe preview inside a 16:10 contact-sheet plate.
// Edit virtual viewport width/height or sandbox permissions here; falls back to poster/plate until loaded.
import { useEffect, useRef, useState } from 'react';
import styles from './LivePreviewFrame.module.scss';

const VIRTUAL_WIDTH = 1280;
const VIRTUAL_HEIGHT = 800;

export default function LivePreviewFrame({
  url,
  title,
  posterSrc,
  frameNumber,
  fallbackLabel,
}) {
  const hostRef = useRef(null);
  const [scale, setScale] = useState(0.4);
  const [shouldMount, setShouldMount] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      if (el.clientWidth > 0) {
        setScale(el.clientWidth / VIRTUAL_WIDTH);
      }
    };
    updateScale();

    let resizeObs;
    if ('ResizeObserver' in window) {
      resizeObs = new ResizeObserver(updateScale);
      resizeObs.observe(el);
    }

    let interObs;
    if ('IntersectionObserver' in window) {
      interObs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShouldMount(true);
            interObs.disconnect();
          }
        },
        { rootMargin: '300px 0px' }
      );
      interObs.observe(el);
    } else {
      setShouldMount(true);
    }

    return () => {
      resizeObs?.disconnect();
      interObs?.disconnect();
    };
  }, []);

  return (
    <div ref={hostRef} className={styles.host}>
      {!loaded && (
        <div className={styles.poster} aria-hidden="true">
          {posterSrc ? (
            <img src={posterSrc} alt="" className={styles.posterImg} loading="lazy" />
          ) : (
            <div className={styles.posterFallback}>
              <span className={styles.posterFrame}>{frameNumber}</span>
              <span className={styles.posterLabel}>{fallbackLabel}</span>
            </div>
          )}
        </div>
      )}

      {shouldMount && url && (
        <iframe
          src={url}
          title={title}
          loading="lazy"
          className={`${styles.iframe} ${loaded ? styles.iframeLoaded : ''}`}
          style={{
            width: `${VIRTUAL_WIDTH}px`,
            height: `${VIRTUAL_HEIGHT}px`,
            transform: `scale(${scale})`,
          }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
