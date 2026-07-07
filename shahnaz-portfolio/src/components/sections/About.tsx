import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionWrapper } from '../layout/SectionWrapper';
import styles from './About.module.css';

export function About() {
  return (
    <SectionWrapper id="about" label="About Me" title="Crafting interfaces that scale">
      <div className={styles.grid}>
        <motion.p
          className={styles.summary}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {portfolioData.summary}
        </motion.p>
        <motion.div
          className={styles.infoCard}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Location</span>
            <span>{portfolioData.location}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Email</span>
            <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>Phone</span>
            <a href={`tel:${portfolioData.phone.replace(/\s/g, '')}`}>{portfolioData.phone}</a>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>LinkedIn</span>
            <a href={portfolioData.linkedinUrl} target="_blank" rel="noopener noreferrer">
              {portfolioData.linkedin}
            </a>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
