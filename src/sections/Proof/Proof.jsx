// Proof section (Fix Proof): LeetCode 300+ DSA summary and verified certificates.
// Edit proof cards here; stats and certificate URLs live in src/content/achievements.js.
import { profile } from '../../content/profile';
import { achievements } from '../../content/achievements';
import Frame from '../../components/Frame/Frame';
import Button from '../../components/Button/Button';
import styles from './Proof.module.scss';

export default function Proof({ sectionRef }) {
  const { proof } = profile.ui;

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} surface-dark`}
      aria-labelledby="proof-heading"
    >
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <span className="t-label">{proof.frame}</span>
          <h2 id="proof-heading" className="t-section-title" data-reveal-title>
            {proof.heading}
          </h2>
        </header>

        <div className={styles.grid}>
          <div data-reveal-fade>
            <Frame
              frameNumber={achievements.dsa.frame}
              tag="DSA"
              tone="dark"
              className={styles.card}
            >
              <div className={styles.cardContent}>
                <h3 className="t-frame-title">{achievements.dsa.headline}</h3>
                <div className={styles.actions}>
                  <Button href={achievements.dsa.profileUrl} variant="secondary" external>
                    {achievements.dsa.profileLabel}
                  </Button>
                </div>
              </div>
            </Frame>
          </div>

          {achievements.certificates.map((cert) => (
            <div key={cert.id} data-reveal-fade>
              <Frame
                frameNumber={cert.frame}
                tag={cert.issuer}
                tone="dark"
                className={styles.card}
              >
                <div className={styles.cardContent}>
                  <h3 className="t-frame-title">{cert.title}</h3>
                  <p className={styles.issuer}>{cert.issuer}</p>
                  <div className={styles.actions}>
                    <Button href={cert.url} variant="secondary" external>
                      {proof.certLabel}
                    </Button>
                  </div>
                </div>
              </Frame>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
