import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Heart, Sparkles, Dribbble, Goal, Shield, Code } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_CONFIG } from '../data/profile';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const AboutSection: React.FC = () => {
  const { t, language } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  // Line drawing scroll animation
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'center 50%'],
  });

  const lineWidth = useTransform(timelineProgress, [0, 1], ['0%', '100%']);
  const lineHeight = useTransform(timelineProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#F7F2EA] text-[#0F1D3A] py-20 lg:py-28 border-b border-[#0F1D3A]/15 overflow-hidden transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          <div className="lg:col-span-7">
            {/* Sliding section label counter */}
            <Reveal direction="right" delay={0.1}>
              <div className="font-mono text-xs uppercase tracking-wider text-[#0F1D3A]/60 mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-[#0F1D3A]/40 inline-block" />
                <span>{t.about.monoLabel}</span>
              </div>
            </Reveal>

            {/* Headline with masked SplitText word-by-word reveal */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[0.98] text-[#0F1D3A]">
              <SplitText text="Curiosity came first." delay={0.15} />
              <br />
              <SplitText text="The code followed." delay={0.35} />
            </h2>
          </div>

          <Reveal direction="up" delay={0.3} className="lg:col-span-5 flex flex-col justify-between pt-2">
            <p className="text-base sm:text-lg text-[#0F1D3A]/80 leading-relaxed mb-4">
              {t.about.paragraph}
            </p>
            <div className="font-handwriting text-xl sm:text-2xl text-[#1E3A8A] font-semibold flex items-center gap-1.5 self-start">
              <span>{t.about.handwrittenNote}</span>
            </div>
          </Reveal>
        </div>

        {/* ========================================================= */}
        {/* Responsive Timeline: Horizontal (Desktop) / Vertical (Mobile) */}
        {/* ========================================================= */}
        <div ref={timelineRef} className="relative mb-20">
          {/* Desktop Horizontal Line (drawn left to right on scroll) */}
          <div className="hidden sm:block absolute top-[22px] left-8 right-8 h-[2px] bg-[#0F1D3A]/15 z-0">
            <motion.div
              style={{ width: prefersReducedMotion ? '100%' : lineWidth }}
              className="h-full bg-[#0F1D3A]"
            />
          </div>

          {/* Mobile Vertical Line (drawn top to bottom on scroll) */}
          <div className="sm:hidden absolute top-6 bottom-6 left-6 w-[2px] bg-[#0F1D3A]/15 z-0">
            <motion.div
              style={{ height: prefersReducedMotion ? '100%' : lineHeight }}
              className="w-full bg-[#0F1D3A]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 relative z-10">
            {PROFILE_CONFIG.timelineChapters.map((item, index) => (
              <motion.div
                key={item.period}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col bg-[#FBF8F2] sm:bg-transparent p-5 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-[#0F1D3A]/10 shadow-xs sm:shadow-none pl-14 sm:pl-0 relative"
              >
                {/* Node marker (positioned at left line on mobile, above on desktop) */}
                <div className="sm:static absolute left-3 top-5 flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#FBF8F2] border-2 border-[#0F1D3A] flex items-center justify-center font-mono text-xs font-bold text-[#0F1D3A] shadow-xs">
                    {item.label}
                  </div>
                  <span className="hidden sm:inline-block font-mono text-xs font-bold uppercase text-[#0F1D3A]/70 bg-[#E3E9F2] px-2 py-0.5 rounded-sm">
                    {item.period}
                  </span>
                </div>

                {/* Mobile Period Tag */}
                <span className="sm:hidden font-mono text-xs font-bold uppercase text-[#0F1D3A]/70 bg-[#E3E9F2] px-2 py-0.5 rounded-sm self-start mb-2">
                  {item.period}
                </span>

                {/* Content */}
                <h3 className="text-xl font-bold tracking-tight text-[#0F1D3A] mb-2 leading-snug">
                  {item.title[language]}
                </h3>
                <p className="text-sm text-[#0F1D3A]/75 leading-relaxed">
                  {item.description[language]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="w-full h-px bg-[#0F1D3A]/15 my-12" />

        {/* ========================================================= */}
        {/* "There's life beyond the laptop" Section                   */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal direction="up" delay={0.1} className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="p-2 rounded-lg bg-[#F2C94C]/30 text-[#0F1D3A] inline-flex">
                <Heart className="w-5 h-5 fill-[#F2C94C] text-[#0F1D3A]" />
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1D3A]">
                {t.about.lifeBeyondTitle}
              </h3>
            </div>
            <p className="text-base text-[#0F1D3A]/80 leading-relaxed mb-6">
              {t.about.lifeBeyondParagraph}
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.25} className="lg:col-span-6">
            {/* Rounded yellow/cream card with spring staggered hobby badges */}
            <div className="bg-[#FFF8E7] rounded-2xl border-2 border-[#F2C94C] p-6 shadow-sm">
              <div className="font-mono text-xs uppercase tracking-wider text-[#0F1D3A]/60 mb-4 flex items-center justify-between">
                <span>{t.about.personalSparks}</span>
                <Sparkles className="w-4 h-4 text-[#F2C94C] fill-[#F2C94C]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PROFILE_CONFIG.hobbies.map((hobby, i) => {
                  const icons = [Dribbble, Goal, Shield, Code];
                  const IconComp = icons[i % icons.length];
                  return (
                    <motion.div
                      key={hobby.title.en}
                      initial={{ scale: 0.85, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: 'spring',
                        stiffness: 350,
                        damping: 22,
                        delay: 0.1 + i * 0.08,
                      }}
                      className="flex items-start gap-3 p-3 bg-white/80 rounded-xl border border-[#0F1D3A]/10 hover:border-[#0F1D3A]/30 transition-colors"
                    >
                      <div className="p-2 rounded-lg bg-[#ADC8EE]/30 text-[#0F1D3A] shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0F1D3A]">{hobby.title[language]}</div>
                        <div className="text-xs text-[#0F1D3A]/70 leading-snug">{hobby.desc[language]}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
