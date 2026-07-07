import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import styles from './SectionWrapper.module.css';

interface SectionWrapperProps {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export function SectionWrapper({ id, label, title, children }: SectionWrapperProps) {
  return (
    <section id={id} className={`section ${styles.section}`}>
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          variants={fadeUp}
        >
          <span className="section-label">{label}</span>
          <h2 className="section-title">{title}</h2>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          variants={fadeUp}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
