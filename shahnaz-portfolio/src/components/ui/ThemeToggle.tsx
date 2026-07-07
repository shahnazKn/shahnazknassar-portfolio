import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isWarm = theme === 'warm';

  return (
    <button
      type="button"
      className={`${styles.toggle} ${isWarm ? styles.warm : styles.dark}`}
      onClick={toggleTheme}
      aria-label={`Switch to ${isWarm ? 'dark' : 'warm'} theme`}
      aria-pressed={!isWarm}
    >
      <span className={styles.iconMoon} aria-hidden>
        ☾
      </span>
      <span className={styles.iconSun} aria-hidden>
        ☀
      </span>
      <motion.span
        className={styles.thumb}
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        animate={{ x: isWarm ? 0 : 24 }}
      />
    </button>
  );
}
