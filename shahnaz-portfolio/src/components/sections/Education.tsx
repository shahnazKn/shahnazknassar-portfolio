import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionWrapper } from '../layout/SectionWrapper';
import styles from './Education.module.css';

export function Education() {
  return (
    <SectionWrapper id="education" label="Education" title="Academic background">
      <div className={styles.grid}>
        <div className={styles.timeline}>
          {portfolioData.education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              className={styles.item}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
            >
              <div className={styles.dot} />
              <div className={styles.content}>
                <span className={styles.period}>{edu.period}</span>
                <h3 className={styles.degree}>{edu.degree}</h3>
                <p className={styles.institution}>{edu.institution}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.certifications}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className={styles.certTitle}>Certifications</h3>
          <ul>
            {portfolioData.certifications.map((cert) => (
              <li key={cert.name}>
                {cert.url ? (
                  <a
                    className={styles.certLink}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cert.name}
                    <span className={styles.certArrow} aria-hidden>
                      ↗
                    </span>
                  </a>
                ) : (
                  cert.name
                )}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
