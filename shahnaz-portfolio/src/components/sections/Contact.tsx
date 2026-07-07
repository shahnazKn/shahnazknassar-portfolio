import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Button } from '../ui/Button';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <SectionWrapper id="contact" label="Contact" title="Let's build something together">
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <p className={styles.text}>
          I&apos;m open to frontend roles, freelance projects, and collaborations on React,
          TypeScript, and Web3 applications. Reach out — I&apos;d love to hear from you.
        </p>
        <div className={styles.actions}>
          <Button href={`mailto:${portfolioData.email}`}>Send Email</Button>
          <Button variant="secondary" href={portfolioData.linkedinUrl}>
            Connect on LinkedIn
          </Button>
        </div>
        <div className={styles.details}>
          <a href={`mailto:${portfolioData.email}`}>{portfolioData.email}</a>
          <span className={styles.divider}>·</span>
          <a href={`tel:${portfolioData.phone.replace(/\s/g, '')}`}>{portfolioData.phone}</a>
          <span className={styles.divider}>·</span>
          <span>{portfolioData.location}</span>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
