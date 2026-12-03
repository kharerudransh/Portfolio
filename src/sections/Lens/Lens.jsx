// Lens section (Behind the Lens): JSSATE Photography Head leadership and hidden gallery until supplied.
// Edit leadership layout and parallax wrapper here; copy and photos live in src/content/profile.js.
import { profile } from '../../content/profile';
import Frame from '../../components/Frame/Frame';
import styles from './Lens.module.scss';

export default function Lens({ sectionRef }) {
  const { lens } = profile.ui;
  const { leadership } = profile;
  const hasGallery = leadership.galleryPhotos.length > 0;

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} surface-dark`}
      aria-labelledby="lens-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <span className="t-label">{lens.frame}</span>
          <h2 id="lens-heading" className="t-section-title" data-reveal-title>
            {lens.heading}
          </h2>
        </header>

        <div className={styles.parallaxWrap} data-parallax>
          <Frame
            frameNumber="35MM"
            tag={leadership.organization}
            tone="dark"
            className={styles.frame}
          >
            <div className={styles.content}>
              <h3 className="t-frame-title">{leadership.role}</h3>
              <p className={styles.org}>{leadership.organization}</p>
              <p className={`${styles.summary} t-body`}>{leadership.summary}</p>
            </div>
          </Frame>
        </div>

        {hasGallery && (
          <div className={styles.gallery}>
            {leadership.galleryPhotos.map((photo) => (
              <figure key={photo.src} className={styles.photoItem} data-parallax>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className={styles.photo}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
