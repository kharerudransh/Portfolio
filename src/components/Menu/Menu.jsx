// Full-screen numbered navigation menu (01 Work .. 04 Contact) with keyboard and Escape support.
// Edit menu layout and focus restoration here; Motion stagger transitions will be added in Phase 3.
import { useEffect, useRef, useState } from 'react';
import { profile } from '../../content/profile';
import styles from './Menu.module.scss';

export default function Menu({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const { menu } = profile.ui;

  useEffect(() => {
    if (!isOpen) return undefined;

    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setIsOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView();
    }
    triggerRef.current?.focus();
  };

  return (
    <>
      <header className={styles.bar}>
        <div className={`container ${styles.barInner}`}>
          <a
            href="#top"
            className={styles.wordmark}
            onClick={(e) => handleLinkClick(e, '#top')}
          >
            {profile.ui.brandTag}
          </a>
          <button
            ref={triggerRef}
            type="button"
            className={styles.trigger}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            onClick={() => setIsOpen(true)}
          >
            {menu.openLabel}
          </button>
        </div>
      </header>

      {isOpen && (
        <div
          id="site-menu"
          className={`${styles.overlay} surface-dark`}
          role="dialog"
          aria-modal="true"
          aria-label={menu.dialogLabel}
        >
          <div className={`container ${styles.overlayInner}`}>
            <div className={styles.overlayTop}>
              <span className="t-label">{menu.frame}</span>
              <button
                ref={closeRef}
                type="button"
                className={styles.closeBtn}
                onClick={() => {
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                {menu.closeLabel}
              </button>
            </div>

            <nav aria-label={menu.dialogLabel}>
              <ol className={styles.navList}>
                {profile.navLinks.map((item) => (
                  <li key={item.href} className={styles.navItem}>
                    <a
                      href={item.href}
                      className={styles.navLink}
                      onClick={(e) => handleLinkClick(e, item.href)}
                    >
                      <span className={styles.navNumber}>{item.number}</span>
                      <span className={styles.navLabel}>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
