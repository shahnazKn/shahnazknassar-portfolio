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

const orbitNodes = ['React', 'TypeScript', 'Angular', 'Next.js', 'Vue.js', 'Ext JS'];
const ORBIT_RADIUS = 128;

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
            {portfolioData.heroTagline}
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
              <span className={styles.statValue}>25%</span>
              <span className={styles.statLabel}>Performance Gains</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>3</span>
              <span className={styles.statLabel}>Industry Domains</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
        >
          <div className={styles.stage}>
            <motion.div
              className={styles.pulse}
              animate={{ scale: [1, 1.25, 1], opacity: [0.55, 0.15, 0.55] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className={`${styles.ring} ${styles.ringOuter}`} />
            <motion.div
              className={`${styles.ring} ${styles.ringInner}`}
              animate={{ rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            />

            <motion.div
              className={styles.orbitField}
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            >
              {orbitNodes.map((node, index) => {
                const angle = (index / orbitNodes.length) * Math.PI * 2;
                const x = Math.cos(angle) * ORBIT_RADIUS;
                const y = Math.sin(angle) * ORBIT_RADIUS;
                return (
                  <div
                    key={node}
                    className={styles.node}
                    style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
                  >
                    <motion.span
                      className={styles.nodeInner}
                      animate={{ rotate: -360 }}
                      transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                    >
                      {node}
                    </motion.span>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              className={styles.avatar}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span>SKN</span>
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
