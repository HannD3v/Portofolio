import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface MarqueeProps {
  items: string[];
}

export const Marquee: React.FC<MarqueeProps> = ({ items }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  // Base progress between -1000 and 1000
  const baseX = useMotionValue(0);

  // Velocity factor: positive when scrolling down, negative when scrolling up
  const velocityFactor = useTransform(smoothVelocity, [ -1000, 0, 1000 ], [ -4, 1, 4 ], {
    clamp: false,
  });

  useAnimationFrame((_t, delta) => {
    if (prefersReducedMotion) return;

    // Base speed: 0.05% per frame
    let moveBy = 0.05 * (delta / 16.66) * velocityFactor.get();

    // Ensure it keeps moving even when stationary
    if (Math.abs(velocityFactor.get()) < 0.1) {
      moveBy = 0.06;
    }

    baseX.set(baseX.get() - moveBy);
  });

  // Wrap around -50% to 0%
  const x = useTransform(baseX, (v) => `${(v % 50)}%`);

  // Quadruple items so there is never an empty gap
  const displayItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-[#0F1D3A] text-white py-3.5 overflow-hidden border-t-2 border-[#0F1D3A] select-none">
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          className="flex items-center gap-8 text-xs font-mono font-bold uppercase tracking-widest text-[#FBF8F2] shrink-0"
          style={{ x }}
        >
          {displayItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#F2C94C] text-sm select-none">★</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
