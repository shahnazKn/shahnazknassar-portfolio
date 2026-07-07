import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import styles from './Card.module.css';

interface CardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  hoverable?: boolean;
}

export function Card({ children, hoverable = true, className = '', ...props }: CardProps) {
  return (
    <motion.div
      className={`${styles.card} ${hoverable ? styles.hoverable : ''} ${className}`.trim()}
      whileHover={hoverable ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
