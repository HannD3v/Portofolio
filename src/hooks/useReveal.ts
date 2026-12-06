import {
  useRef,
  useState,
  useEffect,
  createElement,
  type RefObject,
  type ReactNode,
  type CSSProperties,
} from 'react';
import { motion, useReducedMotion } from 'motion/react';

type RevealDirection = 'bottom' | 'left' | 'right';

interface UseRevealOptions {
  /** IntersectionObserver threshold (0–1). Default 0.15 */
  threshold?: number;
  /** Root margin for the observer. Default '0px' */
  rootMargin?: string;
}

interface UseRevealReturn {
  ref: RefObject<HTMLDivElement | null>;
  isInView: boolean;
}

/**
 * Hook for replayable scroll-reveal in both directions.
 * The element triggers when scrolling into view and resets when scrolling out.
 */
export function useReveal(options: UseRevealOptions = {}): UseRevealReturn {
  const { threshold = 0.15, rootMargin = '0px' } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, isInView };
}

/* ------------------------------------------------------------------ */
/* Reveal component — direction-aware, replayable, reduced-motion safe */
/* ------------------------------------------------------------------ */

interface RevealProps {
  children: ReactNode;
  /** Direction the element enters from. Default 'bottom' */
  direction?: RevealDirection;
  /** Stagger delay in seconds for sequenced reveals. Default 0 */
  delay?: number;
  /** Animation duration in seconds. Default 0.6 */
  duration?: number;
  /** IntersectionObserver threshold. Default 0.15 */
  threshold?: number;
  /** Root margin for the observer */
  rootMargin?: string;
  /** Additional className */
  className?: string;
  /** Additional inline styles */
  style?: CSSProperties;
  /** HTML element to render as. Default 'div' */
  as?: keyof typeof motion;
}

const offsets: Record<RevealDirection, { x: number; y: number }> = {
  bottom: { x: 0, y: 40 },
  left: { x: -40, y: 0 },
  right: { x: 40, y: 0 },
};

export function Reveal({
  children,
  direction = 'bottom',
  delay = 0,
  duration = 0.6,
  threshold = 0.15,
  rootMargin = '0px',
  className,
  style,
  as = 'div',
}: RevealProps) {
  const { ref, isInView } = useReveal({ threshold, rootMargin });
  const prefersReducedMotion = useReducedMotion();

  const offset = offsets[direction];

  // If reduced motion, just show content immediately
  if (prefersReducedMotion) {
    return createElement('div', { ref, className, style }, children);
  }

  const MotionComponent = motion[as] as typeof motion.div;

  return createElement(
    MotionComponent,
    {
      ref,
      className,
      style,
      initial: { opacity: 0, x: offset.x, y: offset.y },
      animate: isInView
        ? { opacity: 1, x: 0, y: 0 }
        : { opacity: 0, x: offset.x, y: offset.y },
      transition: {
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
    children,
  );
}
