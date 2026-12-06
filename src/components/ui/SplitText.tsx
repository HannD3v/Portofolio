import { useRef, useState, useEffect, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type SplitMode = 'word' | 'line';

interface SplitTextProps {
  /** Text string to split and reveal */
  children: string;
  /** Split by 'word' or 'line' (newlines). Default 'word' */
  mode?: SplitMode;
  /** Stagger delay between each unit in seconds. Default 0.04 */
  stagger?: number;
  /** Animation duration per unit in seconds. Default 0.5 */
  duration?: number;
  /** IntersectionObserver threshold. Default 0.2 */
  threshold?: number;
  /** Root margin for the observer */
  rootMargin?: string;
  /** Additional className for the wrapper */
  className?: string;
  /** Additional inline styles for the wrapper */
  style?: CSSProperties;
  /** Tag to wrap each line/word for styling */
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'h4';
}

/**
 * SplitText — masks and reveals text line-by-line or word-by-word on scroll.
 * Replayable in both directions (triggers when scrolling in, resets when scrolling out).
 */
export function SplitText({
  children,
  mode = 'word',
  stagger = 0.04,
  duration = 0.5,
  threshold = 0.2,
  rootMargin = '0px',
  className,
  style,
  as: Wrapper = 'div',
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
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

  // Split text into units
  const units: string[] =
    mode === 'line'
      ? children.split('\n').filter((l) => l.length > 0)
      : children.split(/\s+/).filter((w) => w.length > 0);

  // Reduced motion: show everything at once
  if (prefersReducedMotion) {
    return (
      <Wrapper ref={containerRef as any} className={className} style={style}>
        {children}
      </Wrapper>
    );
  }

  if (mode === 'line') {
    return (
      <div ref={containerRef} className={className} style={style}>
        {units.map((line, i) => (
          <div
            key={i}
            style={{ overflow: 'hidden', display: 'block' }}
          >
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={
                isInView
                  ? { y: '0%', opacity: 1 }
                  : { y: '100%', opacity: 0 }
              }
              transition={{
                duration,
                delay: i * stagger,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              {line}
            </motion.div>
          </div>
        ))}
      </div>
    );
  }

  // Word mode
  return (
    <Wrapper
      ref={containerRef as any}
      className={className}
      style={{ ...style, display: 'flex', flexWrap: 'wrap', gap: '0 0.3em' }}
    >
      {units.map((word, i) => (
        <span
          key={i}
          style={{ overflow: 'hidden', display: 'inline-flex' }}
        >
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            animate={
              isInView
                ? { y: '0%', opacity: 1 }
                : { y: '100%', opacity: 0 }
            }
            transition={{
              duration,
              delay: i * stagger,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            style={{ display: 'inline-block' }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Wrapper>
  );
}
