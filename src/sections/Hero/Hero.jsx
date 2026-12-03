// Hero section (Expose): identity, headline, subline, and primary CTAs above the future WebGL layer.
// Edit Hero layout here; copy and links live in src/content/profile.js.
import { profile } from '../../content/profile';
import Button from '../../components/Button/Button';
import DevTodo from '../../components/DevTodo/DevTodo';
import styles from './Hero.module.scss';

export default function Hero() {
  const { hero } = profile.ui;

  return (
    <section className={`${styles.hero} surface-dark`} aria-labelledby="hero-headline">
      <div className={styles.safelightWash} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.topMeta}>
          <span className="t-label">{hero.frame}</span>
          <span className={styles.brandTag}>{profile.ui.brandTag}</span>
        </div>

        <div className={styles.identity}>
          <p className={styles.name}>{profile.name}</p>
          <p className={styles.role}>{profile.role}</p>
        </div>

        <h1 id="hero-headline" className={`${styles.headline} t-hero`}>
          {profile.headline}
        </h1>

        <p className={`${styles.subline} t-body`}>{profile.subline}</p>

        <div className={styles.actions}>
          <Button href="#work" variant="primary">
            {hero.ctaWork}
          </Button>
          <Button href={`mailto:${profile.email}`} variant="secondary">
            {hero.ctaEmail}
          </Button>
          {profile.resumeUrl && (
            <Button href={profile.resumeUrl} variant="ghost" external>
              {hero.ctaResume}
            </Button>
          )}
        </div>

        <DevTodo text={profile.resumeTodo} />
      </div>
    </section>
  );
}
