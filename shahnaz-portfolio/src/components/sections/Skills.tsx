import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Badge } from '../ui/Badge';
import styles from './Skills.module.css';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
};

export function Skills() {
  return (
    <SectionWrapper id="skills" label="Skills" title="Core competencies">
      <motion.div
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {portfolioData.skills.map((skill) => (
          <motion.div key={skill.name} variants={item} whileHover={{ scale: 1.06 }}>
            <Badge label={skill.name} level={skill.level} />
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
