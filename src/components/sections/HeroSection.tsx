import { useRef, useEffect, useCallback, useMemo } from 'react';
import { useLang } from '@/src/hooks/useLanguage';
import { dictionary } from '@/src/i18n/dictionary';
import { PROFILE } from '@/src/data/profile';
import { motion, useMotionValue, useSpring } from 'motion/react';
import {
  Instagram,
  Github,
  Linkedin,
  Music2,
  MapPin,
  ArrowDown,
  ArrowUpRight,
} from 'lucide-react';
import { Reveal } from '@/src/hooks/useReveal';

/* ------------------------------------------------------------------ */
/*  Smooth scroll helper                                               */
/* ------------------------------------------------------------------ */
function smoothScrollTo(targetId: string, duration = 900) {
  const el = document.getElementById(targetId);
  if (!el) return;
  const start = window.scrollY;
  const end = el.getBoundingClientRect().top + window.scrollY;
  const diff = end - start;
  let startTime: number | null = null;

  function easeInOut(t: number) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(timestamp: number) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, start + diff * easeInOut(progress));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ------------------------------------------------------------------ */
/*  4-pointed sparkle SVG                                              */
/* ------------------------------------------------------------------ */
function Sparkle({
  size = 16,
  color = '#F2C94C',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      className={className}
      aria-hidden
    >
      <path d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Social icon mapper                                                 */
/* ------------------------------------------------------------------ */
const SOCIAL_ICONS: Record<string, React.ElementType> = {
  instagram: Instagram,
  github: Github,
  linkedin: Linkedin,
  tiktok: Music2,
};

/* ------------------------------------------------------------------ */
/*  Floating element wrapper (gentle float / pulse)                    */
/* ------------------------------------------------------------------ */
function FloatingEl({
  children,
  className = '',
  delay = 0,
  y = 8,
  duration = 3.5,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{ y: [0, -y, 0] }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut',
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sticker card                                                       */
/* ------------------------------------------------------------------ */
function StickerCard({
  icon,
  text,
  className = '',
  delay = 0,
}: {
  icon: React.ReactNode;
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <FloatingEl className={className} delay={delay} y={6} duration={4}>
      <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-2 text-sm font-medium text-[#0F1D3A] whitespace-nowrap">
        {icon}
        <span>{text}</span>
      </div>
    </FloatingEl>
  );
}

/* ------------------------------------------------------------------ */
/*  Handwritten note                                                   */
/* ------------------------------------------------------------------ */
function HandwrittenNote({
  text,
  className = '',
  delay = 0,
  rotate = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
  rotate?: number;
}) {
  return (
    <FloatingEl className={className} delay={delay} y={5} duration={4.5}>
      <p
        className="font-[Caveat] text-base md:text-lg text-[#0F1D3A]/70 whitespace-nowrap"
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        {text}
      </p>
    </FloatingEl>
  );
}

/* ================================================================== */
/*  HERO SECTION                                                       */
/* ================================================================== */
export default function HeroSection() {
  const { lang } = useLang();
  const t = dictionary[lang];

  /* ---- Portrait cursor-follow refs ---- */
  const circleRef = useRef<HTMLDivElement>(null);
  const cachedRect = useRef({ cx: 0, cy: 0, radius: 0 });

  const motionX = useMotionValue(0);
  const motionY = useMotionValue(0);
  const motionRotate = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 18, mass: 0.6 };
  const springX = useSpring(motionX, springConfig);
  const springY = useSpring(motionY, springConfig);
  const springRotate = useSpring(motionRotate, springConfig);

  /* Recalculate circle centre & radius */
  const recalc = useCallback(() => {
    if (!circleRef.current) return;
    const rect = circleRef.current.getBoundingClientRect();
    cachedRect.current = {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      radius: rect.width / 2,
    };
  }, []);

  /* Check for coarse pointer & reduced motion */
  const isDisabled = useMemo(() => {
    if (typeof window === 'undefined') return true;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    return coarse || reducedMotion;
  }, []);

  useEffect(() => {
    if (isDisabled) return;

    recalc();

    /* ResizeObserver */
    const ro = new ResizeObserver(recalc);
    if (circleRef.current) ro.observe(circleRef.current);

    /* Scroll listener */
    const onScroll = () => recalc();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Pointer move */
    const onPointerMove = (e: PointerEvent) => {
      const { cx, cy, radius } = cachedRect.current;
      if (radius === 0) return;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius * 1.25) {
        // Active: offset toward cursor, scaled by proximity
        const proximity = 1 - dist / (radius * 1.25);
        const maxOffset = 18;
        const maxRotate = 2.5;

        const normX = dx / (radius * 1.25);
        const normY = dy / (radius * 1.25);

        const offsetX = Math.max(-maxOffset, Math.min(maxOffset, normX * maxOffset * proximity));
        const offsetY = Math.max(-maxOffset, Math.min(maxOffset, normY * maxOffset * proximity));
        const rotate = Math.max(-maxRotate, Math.min(maxRotate, normX * maxRotate * proximity));

        motionX.set(offsetX);
        motionY.set(offsetY);
        motionRotate.set(rotate);
      } else {
        // Inactive
        motionX.set(0);
        motionY.set(0);
        motionRotate.set(0);
      }
    };

    const onPointerLeave = () => {
      motionX.set(0);
      motionY.set(0);
      motionRotate.set(0);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isDisabled, motionX, motionY, motionRotate, recalc]);

  /* ---- Hero text content (bilingual) ---- */
  const heroGreeting = lang === 'id' ? '→ Halo, saya ✨' : '→ Hi, I\'m ✨';
  const heroHeadlinePre = lang === 'id' ? 'Saya seorang' : "I'm a";
  const heroBio =
    lang === 'id'
      ? (PROFILE.bio?.id ?? 'Seorang front-end developer yang suka eksplorasi hal baru di dunia web.')
      : (PROFILE.bio?.en ?? 'A front-end developer who loves exploring new things in the world of web.');
  const heroSeeWork = lang === 'id' ? 'Lihat karya saya' : 'See my work';
  const heroSayHello = lang === 'id' ? 'Sapa saya' : 'Say hello';
  const heroFindMe = lang === 'id' ? 'Temui saya di' : 'Find me on';
  const musicStickerText =
    lang === 'id' ? 'Mungkin lagi dengar Hindia' : 'Maybe listening to Hindia';
  const codeStickerText =
    lang === 'id'
      ? '</> Berawal dari rasa penasaran.'
      : '</> Started from curiosity.';
  const handwrittenNote1 =
    lang === 'id'
      ? 'seorang developer, dan manusia biasa.'
      : 'a developer, and a regular person.';
  const handwrittenNote2 =
    lang === 'id'
      ? "Jomblo ♡ (Top global 'rebahan')"
      : 'Single ♡ (World class procrastinator)';

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: '#ADC8EE' }}
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16 pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-8">
        {/* ============================================================ */}
        {/*  LEFT SIDE – Text content                                    */}
        {/* ============================================================ */}
        <div className="flex-1 max-w-xl lg:max-w-lg xl:max-w-xl z-10">
          {/* Greeting */}
          <Reveal direction="bottom">
            <p className="text-sm md:text-base text-[#0F1D3A]/70 mb-3 font-medium tracking-wide">
              {heroGreeting}
            </p>
          </Reveal>

          {/* Name */}
          <Reveal direction="bottom">
            <h2 className="text-2xl md:text-3xl font-medium text-[#0F1D3A] mb-2">
              {PROFILE.name}
            </h2>
          </Reveal>

          {/* Giant headline */}
          <Reveal direction="bottom">
            <h1
              className="text-[#0F1D3A] mb-6"
              style={{ letterSpacing: '-0.03em', lineHeight: 0.95 }}
            >
              <span className="block text-3xl md:text-4xl lg:text-5xl font-normal">
                {heroHeadlinePre}
              </span>
              <span
                className="block text-5xl md:text-7xl lg:text-8xl font-bold"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                Front-end
              </span>
              <span
                className="block text-5xl md:text-7xl lg:text-8xl font-bold"
                style={{ fontFamily: "'Inter Tight', sans-serif" }}
              >
                Developer.
              </span>
            </h1>
          </Reveal>

          {/* Bio */}
          <Reveal direction="bottom">
            <p className="text-sm md:text-base text-[#0F1D3A]/70 leading-relaxed mb-5 max-w-md">
              {heroBio}
            </p>
          </Reveal>

          {/* Meta: age + location */}
          <Reveal direction="bottom">
            <div className="flex items-center gap-4 text-sm text-[#0F1D3A]/60 mb-6">
              <span>{PROFILE.meta?.age ?? '21 y/o'}</span>
              <span className="flex items-center gap-1">
                <MapPin size={14} className="text-[#0F1D3A]/50" />
                {PROFILE.meta?.location ?? 'Indonesia'}
              </span>
            </div>
          </Reveal>

          {/* Buttons */}
          <Reveal direction="bottom">
            <div className="flex items-center gap-5 mb-8">
              <button
                onClick={() => smoothScrollTo('work')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-sm font-semibold text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1D3A]/50"
                style={{ backgroundColor: '#0F1D3A' }}
              >
                {heroSeeWork}
                <ArrowDown size={16} className="text-[#F2C94C]" />
              </button>
              <button
                onClick={() => smoothScrollTo('contact')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1D3A] hover:underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F1D3A]/50"
              >
                {heroSayHello}
                <ArrowUpRight size={15} />
              </button>
            </div>
          </Reveal>

          {/* Social icons */}
          <Reveal direction="bottom">
            <div className="flex items-center gap-4">
              <span className="text-xs text-[#0F1D3A]/50 uppercase tracking-wider font-medium">
                {heroFindMe}
              </span>
              <div className="flex items-center gap-3">
                {PROFILE.socials?.map((social) => {
                  const Icon = SOCIAL_ICONS[social.icon] ?? Github;
                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="text-[#0F1D3A]/60 hover:text-[#0F1D3A] transition-colors"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>

        {/* ============================================================ */}
        {/*  RIGHT SIDE – Portrait composition                           */}
        {/* ============================================================ */}
        <div className="relative flex-1 flex items-center justify-center min-h-[380px] md:min-h-[440px] lg:min-h-[480px]">
          {/* -- Floating sparkle stars -- */}
          <FloatingEl className="top-4 left-8 md:top-2 md:left-4" delay={0} y={10}>
            <Sparkle size={18} color="#F2C94C" />
          </FloatingEl>
          <FloatingEl className="top-10 right-6 md:top-8 md:right-2" delay={0.7} y={7}>
            <Sparkle size={12} color="#FFFFFF" />
          </FloatingEl>
          <FloatingEl className="bottom-16 left-4 md:bottom-20 md:left-0" delay={1.2} y={9}>
            <Sparkle size={14} color="#F2C94C" />
          </FloatingEl>
          <FloatingEl className="bottom-8 right-12 md:bottom-4 md:right-8" delay={0.4} y={6}>
            <Sparkle size={20} color="#FFFFFF" />
          </FloatingEl>
          <FloatingEl className="top-1/3 left-0 md:-left-4" delay={1.8} y={8}>
            <Sparkle size={10} color="#F2C94C" />
          </FloatingEl>

          {/* -- X mark -- */}
          <FloatingEl className="top-16 right-20 md:top-12 md:right-16" delay={2} y={5} duration={5}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
              <line x1="4" y1="4" x2="16" y2="16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="16" y1="4" x2="4" y2="16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </FloatingEl>

          {/* -- Sticker cards -- */}
          <StickerCard
            icon={<Music2 size={16} className="text-[#F2C94C]" />}
            text={musicStickerText}
            className="-bottom-2 -left-4 md:bottom-4 md:-left-8 lg:-left-12"
            delay={0.3}
          />
          <StickerCard
            icon={
              <span className="text-xs font-mono text-[#0F1D3A]/60">
                {'</>'}
              </span>
            }
            text={codeStickerText}
            className="-top-2 -right-4 md:top-0 md:-right-8 lg:-right-12"
            delay={1}
          />

          {/* -- Handwritten notes -- */}
          <HandwrittenNote
            text={handwrittenNote1}
            className="bottom-0 left-1/2 -translate-x-1/2 md:-bottom-4"
            delay={0.6}
            rotate={-3}
          />
          <HandwrittenNote
            text={handwrittenNote2}
            className="top-0 right-0 md:-top-4 md:right-4"
            delay={1.5}
            rotate={2}
          />

          {/* ======================================================== */}
          {/*  Circle container (COMPLETELY STATIC)                     */}
          {/* ======================================================== */}
          <div
            ref={circleRef}
            className="relative w-[300px] h-[300px] md:w-[380px] md:h-[380px] rounded-full flex items-center justify-center select-none"
            style={{ backgroundColor: '#ADC8EE' }}
          >
            {/* SVG concentric rings + quarter-pie wedges */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 380 380"
              fill="none"
              aria-hidden
            >
              {/* Concentric rings */}
              <circle cx="190" cy="190" r="185" stroke="#B8D4F2" strokeWidth="1" />
              <circle cx="190" cy="190" r="160" stroke="#B8D4F2" strokeWidth="0.75" />
              <circle cx="190" cy="190" r="135" stroke="#C5DCF5" strokeWidth="0.5" />
              <circle cx="190" cy="190" r="110" stroke="#C5DCF5" strokeWidth="0.5" />

              {/* Quarter-pie wedge – top-right (yellow) */}
              <path
                d="M190 190 L190 5 A185 185 0 0 1 375 190 Z"
                fill="#F2C94C"
                opacity="0.25"
              />
              {/* Quarter-pie wedge – bottom-left (yellow) */}
              <path
                d="M190 190 L190 375 A185 185 0 0 1 5 190 Z"
                fill="#F2C94C"
                opacity="0.25"
              />
            </svg>

            {/* Portrait photo (only this moves with cursor) */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-0 flex items-end justify-center"
                style={{
                  x: springX,
                  y: springY,
                  rotate: springRotate,
                }}
              >
                {/* Scale up slightly so head overflows top while body stays in circle */}
                <div className="relative w-[85%] h-[110%] -mb-[2%]">
                  {PROFILE.profileImage ? (
                    <img
                      src={PROFILE.profileImage}
                      alt={PROFILE.name}
                      className="w-full h-full object-cover object-top"
                      draggable={false}
                    />
                  ) : (
                    /* Placeholder silhouette */
                    <div className="w-full h-full bg-[#0F1D3A]/10 flex items-center justify-center">
                      <svg
                        className="w-2/3 h-2/3 text-[#0F1D3A]/20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v2h20v-2c0-3.3-6.7-5-10-5z" />
                      </svg>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
