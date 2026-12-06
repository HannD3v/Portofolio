import React, { useRef, useEffect, useMemo } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  ArrowRight,
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Github,
  Linkedin,
  Instagram,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_CONFIG } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { Marquee } from './Marquee';
import { smoothScrollTo } from '../lib/scroll';

interface HeroProps {
  onOpenConnect?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConnect }) => {
  const { t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);

  // Circle container ref & cached measurements for cursor proximity detection
  const circleRef = useRef<HTMLDivElement>(null);
  const cachedRect = useRef({ cx: 0, cy: 0, radius: 0 });

  // Photo cursor-follow motion values & springs (Change B)
  const photoX = useMotionValue(0);
  const photoY = useMotionValue(0);
  const photoRotate = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 18, mass: 0.6 };
  const springX = useSpring(photoX, springConfig);
  const springY = useSpring(photoY, springConfig);
  const springRotate = useSpring(photoRotate, springConfig);

  // Detect coarse pointers / touch
  const isCoarse = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  }, []);

  const isCursorEffectDisabled = prefersReducedMotion || isCoarse;

  // Scroll fade-out for the entire hero section as before
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  // Track circle center and radius, refresh on resize & scroll
  useEffect(() => {
    if (isCursorEffectDisabled) return;

    const updateRect = () => {
      if (!circleRef.current) return;
      const rect = circleRef.current.getBoundingClientRect();
      cachedRect.current = {
        cx: rect.left + rect.width / 2,
        cy: rect.top + rect.height / 2,
        radius: rect.width / 2,
      };
    };

    updateRect();

    const ro = new ResizeObserver(updateRect);
    if (circleRef.current) ro.observe(circleRef.current);

    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('resize', updateRect, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      const { cx, cy, radius } = cachedRect.current;
      if (radius <= 0) return;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const activeThreshold = radius * 1.25;

      if (dist < activeThreshold) {
        // Active: offset toward cursor scaled by proximity, clamped to max ±18px, rotate up to ±2.5°
        const proximity = 1 - dist / activeThreshold;
        const maxOffset = 18;
        const maxRotate = 2.5;

        const targetX = Math.max(-maxOffset, Math.min(maxOffset, (dx / radius) * maxOffset * proximity * 1.8));
        const targetY = Math.max(-maxOffset, Math.min(maxOffset, (dy / radius) * maxOffset * proximity * 1.8));
        const targetRotate = Math.max(-maxRotate, Math.min(maxRotate, (dx / radius) * maxRotate * proximity * 1.8));

        photoX.set(targetX);
        photoY.set(targetY);
        photoRotate.set(targetRotate);
      } else {
        photoX.set(0);
        photoY.set(0);
        photoRotate.set(0);
      }
    };

    const onPointerLeave = () => {
      photoX.set(0);
      photoY.set(0);
      photoRotate.set(0);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isCursorEffectDisabled, photoX, photoY, photoRotate]);

  const scrollToWork = () => {
    smoothScrollTo('work', 500);
  };

  const scrollToContact = () => {
    if (onOpenConnect) {
      onOpenConnect();
    }
    smoothScrollTo('contact');
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full bg-[#ADC8EE] text-[#0F1D3A] overflow-hidden pt-8 pb-12 lg:pt-14 lg:pb-20 border-b border-[#0F1D3A]/15 min-h-[calc(100vh-4rem)] flex flex-col justify-between"
    >
      <motion.div
        style={{
          opacity: prefersReducedMotion ? 1 : heroOpacity,
          y: prefersReducedMotion ? 0 : heroY,
        }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* ========================================================= */}
          {/* LEFT COLUMN: Editorial Typography & Intros                */}
          {/* ========================================================= */}
          <motion.div
            style={{ y: prefersReducedMotion ? 0 : textParallaxY }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Small line: "→ Hey there, I'm ☀" */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 mb-3"
            >
              <span className="text-[#0F1D3A]/70 font-mono text-sm flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5 inline text-[#0F1D3A]" />
                {t.hero.greeting}
              </span>
              {/* Rotating sun icon in warm yellow */}
              <span
                className="inline-block animate-spin-slow text-[#F2C94C] text-lg select-none"
                title="Sunny curiosity"
              >
                ☀
              </span>
            </motion.div>

            {/* Display Name: "Moh. Khanapi" */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl sm:text-2xl font-medium tracking-tight text-[#0F1D3A]/90 mb-2"
            >
              {t.hero.name}
            </motion.h2>

            {/* Giant Headline on three lines with line-by-line mask reveal */}
            <div className="mb-6">
              <h1 className="text-5xl sm:text-7xl lg:text-[5.4rem] font-extrabold tracking-[-0.05em] leading-[0.92] text-[#0F1D3A]">
                {/* Line 1: "I'm a" */}
                <span className="block overflow-hidden py-0.5">
                  <motion.span
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    {t.hero.roleLine1}
                  </motion.span>
                </span>

                {/* Line 2: "Front-end" */}
                <span className="block overflow-hidden py-0.5">
                  <motion.span
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    {t.hero.roleLine2}
                  </motion.span>
                </span>

                {/* Line 3: "Developer." with self-drawing SVG yellow underline */}
                <span className="relative inline-block mt-0.5">
                  <span className="block overflow-hidden py-0.5">
                    <motion.span
                      initial={{ y: '115%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="block"
                    >
                      {t.hero.roleLine3}
                    </motion.span>
                  </span>

                  {/* Hand-drawn SVG animated yellow underline */}
                  <svg
                    className="absolute -bottom-3 left-0 w-full overflow-visible pointer-events-none"
                    height="18"
                    viewBox="0 0 300 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <motion.path
                      d="M3 14C55 5 180 3 295 12C210 17 95 19 35 15"
                      stroke="#F2C94C"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.2, delay: 0.6, ease: 'easeInOut' }}
                    />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Bio paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#0F1D3A]/80 max-w-xl leading-relaxed mb-6"
            >
              {t.hero.bio}
            </motion.p>

            {/* Meta Row: "[Your age] years old" · Pin "Based in Indonesia" */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 text-sm text-[#0F1D3A] font-medium mb-8"
            >
              <span className="font-bold bg-[#0F1D3A]/10 px-2.5 py-1 rounded-sm">
                {t.hero.age}
              </span>
              <span className="text-[#0F1D3A]/40">/</span>
              <div className="inline-flex items-center gap-1.5 text-[#0F1D3A]/85">
                <MapPin className="w-4 h-4 text-[#0F1D3A]" />
                <span>{t.hero.location}</span>
              </div>
            </motion.div>

            {/* Buttons: [Explore my work ↘] (solid navy) and [Say hello ↗] (text link) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-5 mb-10"
            >
              <button
                onClick={scrollToWork}
                className="px-6 py-3.5 bg-[#0F1D3A] text-white text-sm font-semibold rounded-[5px] hover:bg-[#0F1D3A]/90 hover:shadow-lg transition-all flex items-center gap-2 group active:scale-95 cursor-pointer"
              >
                <span>{t.hero.exploreBtn}</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-1 text-sm font-bold text-[#0F1D3A] hover:underline underline-offset-4 transition-all group py-2 cursor-pointer"
              >
                <span>{t.hero.sayHelloBtn}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>

            {/* Find me around + Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center gap-4 text-xs font-mono uppercase tracking-wider text-[#0F1D3A]/70 pt-2 border-t border-[#0F1D3A]/15"
            >
              <span>{t.hero.findMe}</span>
              <div className="flex items-center gap-3">
                {PROFILE_CONFIG.socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded text-[#0F1D3A] hover:bg-black/5 transition-colors"
                    aria-label={`${PROFILE_CONFIG.name} on ${s.name} (opens in a new tab)`}
                  >
                    {s.name === 'GitHub' && <Github className="w-4 h-4" />}
                    {s.name === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                    {s.name === 'Instagram' && <Instagram className="w-4 h-4" />}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ========================================================= */}
          {/* RIGHT COLUMN: Static Circular Badge & Cursor Photo Follow  */}
          {/* ========================================================= */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-8 pb-4">
            {/* Circle badge container — completely STATIC position relative to layout */}
            <div
              ref={circleRef}
              className="relative w-[320px] h-[320px] sm:w-[410px] sm:h-[410px] flex items-center justify-center"
            >
              {/* Concentric Blue Rings — completely STATIC */}
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-[18px] border-[#92B5E2] opacity-80 pointer-events-none" />
              {/* Middle ring */}
              <div className="absolute inset-6 rounded-full border-[22px] border-[#7CA3D6] opacity-90 pointer-events-none" />
              {/* Inner core circle */}
              <div className="absolute inset-14 rounded-full bg-[#6A94CC] shadow-inner pointer-events-none" />

              {/* Decorative Yellow Shapes — completely STATIC */}
              {/* 1. Quarter-pie wedge at top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 bg-[#F2C94C] rounded-t-full shadow-xs z-10 pointer-events-none" />

              {/* 2. Quarter-pie wedge at bottom-left */}
              <div className="absolute bottom-4 left-4 w-12 h-12 bg-[#F2C94C] rounded-bl-full shadow-xs z-10 pointer-events-none" />

              {/* 3. 4-point sparkle star (large, top-right) — independent float */}
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.15, 1] }}
                transition={{
                  rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="absolute -top-4 right-6 z-20 pointer-events-none"
              >
                <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                  <path
                    d="M18 0C18 9.94113 26.0589 18 36 18C26.0589 18 18 26.0589 18 36C18 26.0589 9.94113 18 0 18C9.94113 18 18 9.94113 18 0Z"
                    fill="#F2C94C"
                  />
                </svg>
              </motion.div>

              {/* 4. 4-point sparkle star (small, bottom-left) — independent float */}
              <motion.div
                animate={{ rotate: -360, scale: [1, 1.2, 1] }}
                transition={{
                  rotate: { duration: 12, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                }}
                className="absolute bottom-10 -left-4 z-20 pointer-events-none"
              >
                <svg width="24" height="24" viewBox="0 0 36 36" fill="none">
                  <path
                    d="M18 0C18 9.94113 26.0589 18 36 18C26.0589 18 18 26.0589 18 36C18 26.0589 9.94113 18 0 18C9.94113 18 18 9.94113 18 0Z"
                    fill="#F2C94C"
                  />
                </svg>
              </motion.div>

              {/* 5. Thin white 'X' mark — independent static decoration */}
              <div className="absolute top-16 left-6 text-white/90 font-bold text-xl select-none z-10 pointer-events-none">
                ✕
              </div>

              {/* ----------------------------------------------------------------- */}
              {/* Portrait Cutout: ONLY the photo follows cursor when near circle  */}
              {/* ----------------------------------------------------------------- */}
              <div className="relative w-full h-full flex items-end justify-center overflow-visible z-15 pointer-events-none">
                <div className="relative w-full h-[118%] overflow-hidden rounded-b-full flex items-end justify-center">
                  <motion.img
                    style={{
                      x: springX,
                      y: springY,
                      rotate: springRotate,
                    }}
                    src={PROFILE_CONFIG.profileImage}
                    alt={PROFILE_CONFIG.name}
                    referrerPolicy="no-referrer"
                    className="h-[96%] w-auto max-w-none object-contain object-bottom drop-shadow-2xl -mb-5"
                    onError={(e) => {
                      e.currentTarget.src = PROFILE_CONFIG.customCutoutSlot;
                    }}
                  />
                </div>
              </div>

              {/* ----------------------------------------------------------------- */}
              {/* Floating tilted sticker cards — independent floating animations  */}
              {/* ----------------------------------------------------------------- */}
              {/* Sticker 1: "♪ Probably listening to lo-fi beats" */}
              <motion.div className="absolute -left-6 sm:-left-12 top-1/2 -translate-y-1/2 z-30 animate-float-slow pointer-events-none">
                <div className="bg-[#FBF8F2] text-[#0F1D3A] border border-[#0F1D3A]/15 px-3 py-2 rounded-lg shadow-md font-mono text-xs whitespace-nowrap -rotate-3 select-none flex items-center gap-1.5">
                  <span className="text-sm">♪</span>
                  <span>{t.hero.stickerListening}</span>
                </div>
              </motion.div>

              {/* Sticker 2: "</> Built on curiosity." */}
              <motion.div className="absolute -right-4 sm:-right-8 bottom-6 z-30 animate-float-delayed pointer-events-none">
                <div className="bg-[#FBF8F2] text-[#0F1D3A] border border-[#0F1D3A]/15 px-3.5 py-2 rounded-lg shadow-md font-mono text-xs whitespace-nowrap rotate-3 select-none flex items-center gap-1.5">
                  <span className="font-bold text-[#0F1D3A]">&lt;/&gt;</span>
                  <span>{t.hero.stickerCuriosity}</span>
                </div>
              </motion.div>

              {/* ----------------------------------------------------------------- */}
              {/* Handwritten notes with curved underline and arrow                */}
              {/* ----------------------------------------------------------------- */}
              {/* Note 1: "Coffee first, ♡ code second." */}
              <div className="absolute -top-10 -left-6 sm:-left-10 z-30 pointer-events-none select-none">
                <div className="font-handwriting text-xl sm:text-2xl text-[#0F1D3A] font-semibold -rotate-6 flex flex-col items-start">
                  <span className="relative">
                    {t.hero.noteCoffee}
                    <svg
                      className="absolute -bottom-1 left-0 w-full"
                      height="6"
                      viewBox="0 0 160 6"
                      fill="none"
                    >
                      <path
                        d="M2 4C40 2 120 1 158 4"
                        stroke="#F2C94C"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              {/* Note 2: "a developer, and a human being." with curved arrow */}
              <div className="absolute -top-12 -right-8 sm:-right-16 z-30 pointer-events-none select-none">
                <div className="font-handwriting text-lg sm:text-xl text-[#0F1D3A] font-medium rotate-6 flex flex-col items-center">
                  <span>{t.hero.noteHuman}</span>
                  <svg
                    width="44"
                    height="32"
                    viewBox="0 0 50 36"
                    fill="none"
                    className="mt-0.5 text-[#0F1D3A]"
                  >
                    <path
                      d="M10 4C24 6 38 15 32 30M32 30L24 24M32 30L38 22"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Marquee with velocity and reverse scroll reaction */}
      <Marquee items={t.hero.marqueeItems} />
    </section>
  );
};
export default Hero;
