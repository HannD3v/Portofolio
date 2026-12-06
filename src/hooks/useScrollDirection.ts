import { useState, useEffect, useRef } from 'react';

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const lastScrollYRef = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      const lastScrollY = lastScrollYRef.current;
      const direction = currentScrollY > lastScrollY ? 'down' : 'up';

      // Only update state when direction actually changes
      if (
        direction !== scrollDirection &&
        Math.abs(currentScrollY - lastScrollY) > 6
      ) {
        setScrollDirection(direction);
      }

      const scrolled = currentScrollY > 40;
      if (scrolled !== isScrolled) {
        setIsScrolled(scrolled);
      }

      setScrollY(currentScrollY);
      lastScrollYRef.current = currentScrollY > 0 ? currentScrollY : 0;
      ticking.current = false;
    };

    const requestTick = () => {
      if (!ticking.current) {
        requestAnimationFrame(updateScrollDirection);
        ticking.current = true;
      }
    };

    window.addEventListener('scroll', requestTick, { passive: true });
    return () => window.removeEventListener('scroll', requestTick);
  }, [scrollDirection, isScrolled]);

  return { scrollDirection, isScrolled, scrollY };
}
