import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionWrapper } from '../layout/SectionWrapper';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import styles from './Projects.module.css';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Projects() {
  return (
    <SectionWrapper id="projects" label="Projects" title="Selected work">
      <motion.div
        className={styles.grid}
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
      >
        {portfolioData.projects.map((project) => (
          <motion.div key={project.title} variants={item}>
            <Card className={styles.projectCard}>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.stack}>
                {project.stack.map((tech) => (
                  <Badge key={tech} label={tech} />
                ))}
              </div>
              <ul className={styles.highlights}>
                {project.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
