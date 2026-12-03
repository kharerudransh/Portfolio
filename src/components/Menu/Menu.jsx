// Global navigation bar ("RK." + desktop inline links, becoming a Menu drawer on mobile) using difference blending.
// Edit link behavior and accessible focus trap here; link labels live in src/content/profile.js.
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { profile } from '../../content/profile';
import {
  menuOverlayVariants,
  menuListVariants,
  menuItemVariants,
} from '../../animations/motionVariants';
import styles from './Menu.module.scss';

export default function Menu({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const overlayRef = useRef(null);
  const { menu } = profile.ui;

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && overlayRef.current) {
        const focusables = Array.from(
          overlayRef.current.querySelectorAll('a[href], button:not([disabled])')
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleLinkClick = (event, href, fromOverlay = false) => {
    event.preventDefault();
    setIsOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView();
    }
    if (fromOverlay) {
      triggerRef.current?.focus();
    }
  };

  return (
    <>
      <header className={styles.bar}>
        <div className={styles.barInner}>
          <a
            href="#top"
            className={styles.logo}
            onClick={(e) => handleLinkClick(e, '#top')}
          >
            {menu.logo}
          </a>

          <nav className={styles.desktopNav} aria-label={menu.dialogLabel}>
            <ul className={styles.desktopList}>
              {profile.navLinks.map((item, index) => (
                <li key={item.label} className={styles.desktopItem}>
                  <a
                    href={item.href}
                    className={styles.desktopLink}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {index === 0 && <span className={styles.activeDot} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="site-menu"
            ref={overlayRef}
            className={`${styles.overlay} surface-dark`}
            role="dialog"
            aria-modal="true"
            aria-label={menu.dialogLabel}
            variants={menuOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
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
                <motion.ol
                  className={styles.navList}
                  variants={menuListVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {profile.navLinks.map((item) => (
                    <motion.li
                      key={item.label}
                      className={styles.navItem}
                      variants={menuItemVariants}
                    >
                      <a
                        href={item.href}
                        className={styles.navLink}
                        onClick={(e) => handleLinkClick(e, item.href, true)}
                      >
                        <span className={styles.navNumber}>{item.number}</span>
                        <span className={styles.navLabel}>{item.label}</span>
                      </a>
                    </motion.li>
                  ))}
                </motion.ol>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
