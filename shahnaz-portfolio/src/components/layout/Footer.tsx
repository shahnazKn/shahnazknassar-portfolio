import { portfolioData } from '../../data/portfolio';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {year} {portfolioData.name}. Built with React & TypeScript.
        </p>
        <div className={styles.links}>
          <a href={`mailto:${portfolioData.email}`}>Email</a>
          <a href={portfolioData.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
