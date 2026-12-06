export const NAVBAR_H_DESKTOP = 104;
export const NAVBAR_H_MOBILE = 72;

let activeScrollRaf: number | null = null;

/**
 * Smooth scroll to element by id with responsive easing and immediate start,
 * accounting for sticky navbar height.
 */
export function smoothScrollTo(id: string, duration = 650) {
  const el = document.getElementById(id);
  if (!el) return;

  if (activeScrollRaf !== null) {
    cancelAnimationFrame(activeScrollRaf);
    activeScrollRaf = null;
  }

  const navH =
    window.innerWidth >= 768 ? NAVBAR_H_DESKTOP : NAVBAR_H_MOBILE;
  const targetY = Math.max(
    0,
    el.getBoundingClientRect().top + window.scrollY - navH,
  );
  const startY = window.scrollY;
  const diff = targetY - startY;

  if (Math.abs(diff) < 2) return;

  const startTime = performance.now();

  // EaseOutCubic starts moving immediately on the first frame (no initial sluggishness)
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (ts: number) => {
    const elapsed = Math.max(0, ts - startTime);
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + diff * easeOutCubic(progress));
    if (progress < 1) {
      activeScrollRaf = requestAnimationFrame(step);
    } else {
      activeScrollRaf = null;
    }
  };

  activeScrollRaf = requestAnimationFrame(step);
}
