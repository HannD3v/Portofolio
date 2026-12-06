import React, { useRef, useMemo } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, GraduationCap, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DUMMY_JOURNEY } from '../data/profile';
import { Reveal } from './Reveal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const JourneySection: React.FC = () => {
  const { t, language } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const eduCardRef = useRef<HTMLDivElement>(null);

  const isCoarse = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: coarse)').matches;
  }, []);

  const disableCardTilt = prefersReducedMotion || isCoarse;

  // Interactive mouse-follow tilt & magnetic movement for Education card
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawRotateZ = useMotionValue(2);

  const springCfg = { stiffness: 280, damping: 20, mass: 0.45 };
  const cardX = useSpring(rawX, springCfg);
  const cardY = useSpring(rawY, springCfg);
  const cardRotateX = useSpring(rawRotateX, springCfg);
  const cardRotateY = useSpring(rawRotateY, springCfg);
  const cardRotateZ = useSpring(rawRotateZ, springCfg);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disableCardTilt || !eduCardRef.current) return;
    const rect = eduCardRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1

    rawX.set(nx * 10);
    rawY.set(ny * 10);
    rawRotateY.set(nx * 8);
    rawRotateX.set(-ny * 8);
    rawRotateZ.set(0);
  };

  const handleCardPointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawRotateZ.set(2);
  };

  // Line drawing scroll animation
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="journey"
      className="relative w-full bg-[#E3E9F2] text-[#0F1D3A] py-20 lg:py-28 border-b border-[#0F1D3A]/15 overflow-hidden transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7">
            {/* Sliding section label */}
            <Reveal direction="right" delay={0.1}>
              <div className="font-mono text-xs uppercase tracking-wider text-[#0F1D3A]/60 mb-2 flex items-center gap-2">
                <span className="w-4 h-px bg-[#0F1D3A]/40 inline-block" />
                <span>{t.journey.monoLabel}</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F1D3A]">
                {t.journey.heading}
              </h2>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.25} className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#0F1D3A]/80 leading-relaxed">
              {t.journey.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Two-Column Grid: Vertical Timeline on Left, Tilted Paper Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* ========================================================= */}
          {/* Left: Vertical Timeline with Numbered Circular Nodes      */}
          {/* ========================================================= */}
          <div ref={timelineRef} className="lg:col-span-7 relative">
            {/* Scroll-drawing vertical line */}
            <div className="absolute top-6 bottom-6 left-5 w-[2px] bg-[#0F1D3A]/15 z-0">
              <motion.div
                style={{ height: prefersReducedMotion ? '100%' : lineHeight }}
                className="w-full bg-[#0F1D3A]"
              />
            </div>

            <div className="space-y-10 relative z-10">
              {DUMMY_JOURNEY.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-start gap-5 sm:gap-6"
                >
                  {/* Numbered Circular Node */}
                  <div className="w-10 h-10 rounded-full bg-[#FBF8F2] border-2 border-[#0F1D3A] flex items-center justify-center font-mono text-xs font-bold text-[#0F1D3A] shadow-xs shrink-0 mt-0.5">
                    {item.number}
                  </div>

                  {/* Entry Card */}
                  <div className="flex-1 bg-[#FBF8F2] rounded-xl p-5 sm:p-6 border border-[#0F1D3A]/15 shadow-xs hover:border-[#0F1D3A]/40 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#0F1D3A] tracking-tight">
                          {item.organization}
                        </h3>
                        <span className="text-[#0F1D3A]/40">·</span>
                        <span className="font-semibold text-sm text-[#0F1D3A]/85">
                          {item.role[language]}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#0F1D3A]/60 bg-[#E3E9F2] px-2 py-0.5 rounded-sm">
                        {typeof item.badge === 'object' ? item.badge[language] : item.badge}
                      </span>
                    </div>

                    <p className="text-sm text-[#0F1D3A]/80 leading-relaxed">
                      {item.description[language]}
                    </p>

                    {item.link && item.link !== '#' && (
                      <a
                        href={item.link}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F1D3A] hover:underline underline-offset-4 transition-all mt-4"
                      >
                        <span>{item.organization}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ========================================================= */}
          {/* Right: Mouse-Reactive Tilted Paper Card ("Currently learning") */}
          {/* ========================================================= */}
          <div
            className="lg:col-span-5 flex justify-center lg:justify-end p-4 -m-4"
            style={{ perspective: 900 }}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
          >
            <motion.div
              ref={eduCardRef}
              initial={{ opacity: 0, x: 36 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={
                disableCardTilt
                  ? { rotate: 2 }
                  : {
                      x: cardX,
                      y: cardY,
                      rotateX: cardRotateX,
                      rotateY: cardRotateY,
                      rotate: cardRotateZ,
                      transformStyle: 'preserve-3d',
                    }
              }
              whileHover={disableCardTilt ? undefined : { scale: 1.03 }}
              className="relative w-full max-w-md bg-[#FFFDF9] rounded-2xl p-7 sm:p-8 border-2 border-[#0F1D3A]/20 shadow-xl will-change-transform cursor-default"
            >
              {/* Paper Tape / Pin Detail at Top Center */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#F2C94C]/85 border border-[#0F1D3A]/20 shadow-xs -rotate-1 rounded-xs flex items-center justify-center">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#0F1D3A] font-bold">
                  {t.journey.officialBadge}
                </span>
              </div>

              {/* Card Header */}
              <div className="flex items-center justify-between mt-2 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-lg bg-[#ADC8EE]/40 flex items-center justify-center text-[#0F1D3A]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F1D3A]/60 block">
                      {t.journey.currentlyLearning}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#0F1D3A]">
                      {t.journey.schoolYears}
                    </span>
                  </div>
                </div>
                <Sparkles className="w-4 h-4 text-[#F2C94C] fill-[#F2C94C]" />
              </div>

              {/* School Details */}
              <h3 className="text-2xl font-extrabold text-[#0F1D3A] tracking-tight mb-1">
                {t.journey.schoolName}
              </h3>
              <div className="text-sm font-bold text-[#1E3A8A] mb-3">
                {t.journey.schoolMajor}
              </div>

              <p className="text-sm text-[#0F1D3A]/80 leading-relaxed mb-6">
                {t.journey.schoolDesc}
              </p>

              {/* Highlights */}
              <div className="space-y-2 border-t border-[#0F1D3A]/10 pt-4 text-xs text-[#0F1D3A]/85 font-mono">
                <div className="flex items-center justify-between">
                  <span>{t.journey.locationLabel}</span>
                  <span className="font-bold">{t.journey.locationValue}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{t.journey.curriculumLabel}</span>
                  <span className="font-bold">{t.journey.curriculumValue}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{t.journey.statusLabel}</span>
                  <span className="font-bold text-emerald-800">{t.journey.statusValue}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
