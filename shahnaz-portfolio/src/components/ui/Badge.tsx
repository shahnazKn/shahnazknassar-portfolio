import styles from './Badge.module.css';

interface BadgeProps {
  label: string;
  level?: string;
}

export function Badge({ label, level }: BadgeProps) {
  return (
    <span className={styles.badge}>
      {label}
      {level && <span className={styles.level}>{level}</span>}
    </span>
  );
}
