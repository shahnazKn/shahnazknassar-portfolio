import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Card } from '../ui/Card';
import styles from './Experience.module.css';

export function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = portfolioData.experience[activeIndex];

  return (
    <SectionWrapper id="experience" label="Experience" title="Where I've worked">
      <div className={styles.layout}>
        <div className={styles.tabs} role="tablist" aria-label="Work experience">
          {portfolioData.experience.map((job, index) => (
            <button
              key={job.company}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              className={`${styles.tab} ${activeIndex === index ? styles.tabActive : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className={styles.tabCompany}>{job.company}</span>
              <span className={styles.tabPeriod}>{job.period}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.company}
            role="tabpanel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card hoverable={false}>
              <div className={styles.header}>
                <div>
                  <h3 className={styles.role}>{active.role}</h3>
                  <p className={styles.meta}>
                    {active.company} · {active.location}
                  </p>
                </div>
                <span className={styles.period}>{active.period}</span>
              </div>
              <ul className={styles.list}>
                {active.highlights.map((point) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {point}
                  </motion.li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
