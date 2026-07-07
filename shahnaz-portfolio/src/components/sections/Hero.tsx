import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { Button } from '../ui/Button';
import styles from './Hero.module.css';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

export function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.glow} aria-hidden />
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.content}
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p className={styles.eyebrow} variants={item}>
            {portfolioData.location}
          </motion.p>
          <motion.h1 className={styles.title} variants={item}>
            Hi, I&apos;m{' '}
            <span className={styles.highlight}>{portfolioData.name.split(' ')[0]}</span>
          </motion.h1>
          <motion.p className={styles.subtitle} variants={item}>
            {portfolioData.title}
          </motion.p>
          <motion.p className={styles.summary} variants={item}>
            Building scalable SPAs with React & TypeScript — from Figma pixels to Web3 wallet flows.
          </motion.p>
          <motion.div className={styles.actions} variants={item}>
            <Button href="#projects">View Projects</Button>
            <Button variant="secondary" href={`mailto:${portfolioData.email}`}>
              Get in Touch
            </Button>
          </motion.div>
          <motion.div className={styles.stats} variants={item}>
            <div className={styles.stat}>
              <span className={styles.statValue}>6+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>4</span>
              <span className={styles.statLabel}>Major Projects</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>Web3</span>
              <span className={styles.statLabel}>Wallet Integration</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
        >
          <div className={styles.orbit}>
            <motion.div
              className={styles.orbitRing}
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
            <div className={styles.avatar}>
              <span>SKN</span>
            </div>
            <motion.div
              className={`${styles.floatingTag} ${styles.tag1}`}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              React
            </motion.div>
            <motion.div
              className={`${styles.floatingTag} ${styles.tag2}`}
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              TypeScript
            </motion.div>
            <motion.div
              className={`${styles.floatingTag} ${styles.tag3}`}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              Web3
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className={styles.scrollHint}
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        ↓
      </motion.a>
    </section>
  );
}
