import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { ThemeToggle } from '../ui/ThemeToggle';
import styles from './Navbar.module.css';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = portfolioData.navLinks.map((link) => link.id);
  const activeId = useScrollSpy(sectionIds);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <motion.header
      className={styles.navbar}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className={`container ${styles.inner}`}>
        <button
          type="button"
          className={styles.logo}
          onClick={() => scrollTo('hero')}
          aria-label="Scroll to top"
        >
          <span className={styles.logoMark}>S</span>
          <span className={styles.logoText}>Shahnaz</span>
        </button>

        <nav className={styles.desktopNav} aria-label="Main navigation">
          {portfolioData.navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={`${styles.navLink} ${activeId === link.id ? styles.active : ''}`}
              onClick={() => scrollTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className={styles.mobileNav}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            aria-label="Mobile navigation"
          >
            {portfolioData.navLinks.map((link, index) => (
              <motion.button
                key={link.id}
                type="button"
                className={`${styles.mobileLink} ${activeId === link.id ? styles.active : ''}`}
                onClick={() => scrollTo(link.id)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
