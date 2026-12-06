import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  staggerChildren?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  direction = 'up',
  staggerChildren,
  className = '',
  ...props
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const getInitialPosition = () => {
    if (prefersReducedMotion || direction === 'none') return { x: 0, y: 0 };
    switch (direction) {
      case 'up':
        return { x: 0, y: 32 };
      case 'down':
        return { x: 0, y: -32 };
      case 'left':
        return { x: 32, y: 0 };
      case 'right':
        return { x: -32, y: 0 };
      default:
        return { x: 0, y: 32 };
    }
  };

  const initial = {
    opacity: 0,
    ...getInitialPosition(),
  };

  const whileInView = {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: prefersReducedMotion ? 0.3 : 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: staggerChildren || undefined,
    },
  };

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={{ once: true, amount: 0.2 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};
