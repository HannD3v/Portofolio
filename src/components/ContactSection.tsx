import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  MapPin,
  Instagram,
  Github,
  Linkedin,
} from 'lucide-react';
import { useLang } from '../hooks/useLanguage';
import { PROFILE_CONFIG } from '../data/profile';
import { useReveal, Reveal } from '../hooks/useReveal';
import { SplitText } from './ui/SplitText';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const socialIcons: Record<string, React.ElementType> = {
  LinkedIn: Linkedin,
  Instagram,
  GitHub: Github,
};

export const ContactSection: React.FC = () => {
  const { lang } = useLang();
  const prefersReducedMotion = usePrefersReducedMotion();

  // Replayable in-view observer for whole section & magnetic circle
  const { ref: sectionRef, isInView } = useReveal({ threshold: 0.15 });

  // Magnetic cursor pull on yellow action circle
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 160, damping: 16 });
  const springY = useSpring(magY, { stiffness: 160, damping: 16 });

  const handleCircleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    magX.set((e.clientX - cx) * 0.22);
    magY.set((e.clientY - cy) * 0.22);
  };

  const handleCircleMouseLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  const labelText =
    lang === 'id'
      ? '06 / Semua berawal dari sapaan'
      : '06 / It all starts with a hello';

  const headlineText =
    lang === 'id' ? 'Punya ide?\nMari bicarakan.' : "Got an idea?\nLet's talk.";

  const paragraphText =
    lang === 'id'
      ? 'Proyek, kolaborasi, atau rekomendasi musik. Saya ingin mendengar ide yang sedang kamu pikirkan.'
      : "Projects, collaborations, or music recommendations. I'd love to hear what's on your mind.";

  const madeInText =
    lang === 'id'
      ? 'Dibuat di Indonesia. Sampai jumpa!'
      : 'Made in Indonesia. See you soon!';

  const copyrightText = `© 2026 ${PROFILE_CONFIG.name}`;

  const socials = PROFILE_CONFIG.socials.map((s) => ({
    name: s.name,
    handle: s.handle,
    url: s.url,
    icon: socialIcons[s.name] || Github,
  }));

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-[#ADC8EE] text-[#0F1D3A] overflow-hidden min-h-[calc(100vh-104px)] flex flex-col justify-between pt-16 pb-12 sm:pt-20 sm:pb-14 scroll-mt-[104px] md:scroll-mt-[104px]"
      style={{ backgroundColor: '#ADC8EE' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex-1 flex flex-col justify-between">
        {/* Top-left mono label (slides in from left) */}
        <div className="mb-10 sm:mb-14">
          <Reveal direction="left" delay={0.08} duration={0.6}>
            <span className="font-mono text-xs sm:text-sm tracking-wide text-[#0F1D3A]/80 font-medium">
              {labelText}
            </span>
          </Reveal>
        </div>

        {/* Hero headline & Yellow Circle block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12 lg:mb-16">
          {/* Left: Giant 2-line Headline + Sub-paragraph */}
          <div className="lg:col-span-8 flex flex-col">
            <SplitText
              mode="line"
              duration={0.65}
              stagger={0.12}
              className="text-5xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-[-0.05em] leading-[0.93] text-[#0F1D3A]"
            >
              {headlineText}
            </SplitText>

            {/* Paragraph fades & scales in */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={
                isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.6,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-base sm:text-lg text-[#0F1D3A]/80 max-w-xl leading-relaxed mt-6"
            >
              {paragraphText}
            </motion.p>
          </div>

          {/* Right: Large 156px Yellow Action Circle with Navy Arrow & Magnetic Hover */}
          <div className="lg:col-span-4 flex items-center justify-start lg:justify-end pt-4 lg:pt-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{
                duration: 0.65,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <motion.a
                href={`mailto:${PROFILE_CONFIG.email}`}
                onMouseMove={handleCircleMouseMove}
                onMouseLeave={handleCircleMouseLeave}
                style={{
                  x: prefersReducedMotion ? 0 : springX,
                  y: prefersReducedMotion ? 0 : springY,
                }}
                className="group relative w-[140px] h-[140px] sm:w-[156px] sm:h-[156px] rounded-full bg-[#F2C94C] flex items-center justify-center text-[#0F1D3A] shadow-md hover:scale-[1.08] active:scale-95 transition-transform duration-300 cursor-pointer"
                aria-label={lang === 'en' ? 'Send Email' : 'Kirim Email'}
              >
                <ArrowUpRight
                  size={54}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:rotate-6 text-[#0F1D3A]"
                />
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* 2×2 Social Rows Grid (1 col on mobile, 2 cols on tablet/desktop) */}
        <div className="relative border-b border-[#0F1D3A]/20 mb-8 sm:mb-12">
          {/* Bottom hairline draws from left to right */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#0F1D3A]/20 origin-left pointer-events-none"
          />

          <div className="grid grid-cols-1 md:grid-cols-2">
            {socials.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.div
                  key={social.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative group border-t border-[#0F1D3A]/20 ${
                    index === 2 ? 'md:col-span-2' : ''
                  }`}
                >
                  {/* Row top hairline draws left to right */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.15 + index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute top-0 left-0 right-0 h-[1px] bg-[#0F1D3A]/20 origin-left pointer-events-none"
                  />

                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${PROFILE_CONFIG.name} on ${social.name} (opens in a new tab)`}
                    className="flex items-center justify-between px-3 sm:px-6 h-[108px] transition-colors duration-200 hover:bg-white/20 select-none cursor-pointer"
                  >
                    {/* Brand icon + Platform Name */}
                    <div className="flex items-center gap-3.5 transition-transform duration-200 group-hover:translate-x-1">
                      <Icon className="w-5 h-5 text-[#0F1D3A]" />
                      <span className="text-base sm:text-lg font-semibold text-[#0F1D3A]">
                        {social.name}
                      </span>
                    </div>

                    {/* Dummy Handle in Middle */}
                    <span className="text-xs sm:text-sm text-[#0F1D3A]/70 font-mono">
                      {social.handle}
                    </span>

                    {/* Arrow ↗ on Right */}
                    <ArrowUpRight
                      size={18}
                      className="text-[#0F1D3A] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Line: Pin + "Dibuat di Indonesia. Sampai jumpa!" & Quiet Copyright */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#0F1D3A]/10 text-xs text-[#0F1D3A]/80">
          <div className="flex items-center gap-2 font-medium">
            <MapPin size={15} className="text-[#0F1D3A] shrink-0" />
            <span>{madeInText}</span>
          </div>

          <div className="font-mono text-[11px] text-[#0F1D3A]/55">
            {copyrightText}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
