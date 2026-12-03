// Contact section (Print): Email, GitHub, LinkedIn, and LeetCode links with no form or phone number.
// Edit link layout here; URLs and labels live in src/content/profile.js.
import { profile } from '../../content/profile';
import Button from '../../components/Button/Button';
import styles from './Contact.module.scss';

export default function Contact({ sectionRef }) {
  const { contact } = profile.ui;

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className={`${styles.section} surface-dark`}
      aria-labelledby="contact-heading"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <span className="t-label">{contact.frame}</span>
          <h2 id="contact-heading" className="t-section-title" data-reveal-title>
            {contact.heading}
          </h2>
          <p className={`${styles.prompt} t-body`}>{contact.prompt}</p>
        </div>

        <div className={styles.links} data-reveal-fade>
          <Button href={`mailto:${profile.email}`} variant="primary">
            {contact.links.emailLabel}
          </Button>
          <Button href={profile.githubUrl} variant="secondary" external>
            {contact.links.githubLabel}
          </Button>
          <Button href={profile.linkedinUrl} variant="secondary" external>
            {contact.links.linkedinLabel}
          </Button>
          <Button href={profile.leetcodeUrl} variant="secondary" external>
            {contact.links.leetcodeLabel}
          </Button>
        </div>

        <div className={styles.bottom}>
          <p className={styles.emailText}>{profile.email}</p>
          <p className={styles.footerNote}>{contact.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
