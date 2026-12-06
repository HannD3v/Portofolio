import { useState, useEffect } from 'react';

const SECTION_IDS = ['hero', 'about', 'work', 'journey', 'music', 'contact'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/**
 * Scroll spy hook that updates only when the active section id actually changes.
 * When contact is active (or scrolled to the bottom), keeps 'music' underlined
 * because the contact section has no nav link of its own.
 */
export function useScrollSpy(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const navH = window.innerWidth >= 768 ? 104 : 72;

      // Bottom of page check
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection((prev) => (prev === 'music' ? prev : 'music'));
        return;
      }

      // If near the very top of hero
      if (scrollY < 120) {
        setActiveSection((prev) => (prev === 'hero' ? prev : 'hero'));
        return;
      }

      // Check sections from bottom to top with an offset
      const targetOffset = scrollY + navH + 120;
      const reversedIds = [...SECTION_IDS].reverse();

      for (const id of reversedIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (targetOffset >= top) {
            const resolvedId = id === 'contact' ? 'music' : (id as SectionId);
            setActiveSection((prev) => (prev === resolvedId ? prev : resolvedId));
            return;
          }
        }
      }

      setActiveSection((prev) => (prev === 'hero' ? prev : 'hero'));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return activeSection;
}
