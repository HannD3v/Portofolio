import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLang } from '../hooks/useLanguage';
import { PROFILE_CONFIG } from '../data/profile';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { smoothScrollTo, NAVBAR_H_DESKTOP, NAVBAR_H_MOBILE } from '../lib/scroll';

/* ─── Nav section configuration ─── */
const NAV_SECTIONS = ['about', 'work', 'journey', 'music'] as const;
type NavSection = (typeof NAV_SECTIONS)[number];

/* ═══════════════════════════════════════════════════
   Language Switch
   Fixed-width cells, sliding translateX underline
   ═══════════════════════════════════════════════════ */
const CELL_W = 48;
const SEP_W = 12;

function LanguageSwitch({ mobile = false }: { mobile?: boolean }) {
  const { lang, setLang } = useLang();

  const underlineX = lang === 'en' ? 0 : CELL_W + SEP_W;

  return (
    <div
      className={`relative flex items-center select-none ${
        mobile ? 'h-12' : 'h-[104px]'
      }`}
      role="radiogroup"
      aria-label="Language"
    >
      <button
        role="radio"
        aria-checked={lang === 'en'}
        onClick={() => setLang('en')}
        className={`relative z-10 text-[15px] tracking-wide text-[#0F1D3A] cursor-pointer transition-[font-weight] duration-200 ${
          lang === 'en' ? 'font-bold' : 'font-normal'
        }`}
        style={{ width: CELL_W, textAlign: 'center' }}
      >
        EN
      </button>

      <span
        className="text-[15px] text-[#0F1D3A] select-none text-center"
        style={{ opacity: 0.4, width: SEP_W }}
        aria-hidden="true"
      >
        /
      </span>

      <button
        role="radio"
        aria-checked={lang === 'id'}
        onClick={() => setLang('id')}
        className={`relative z-10 text-[15px] tracking-wide text-[#0F1D3A] cursor-pointer transition-[font-weight] duration-200 ${
          lang === 'id' ? 'font-bold' : 'font-normal'
        }`}
        style={{ width: CELL_W, textAlign: 'center' }}
      >
        ID
      </button>

      {/* Sliding underline (wider than text, positioned 20–24px above navbar bottom on desktop) */}
      <span
        className="absolute h-[2px] bg-[#0F1D3A] pointer-events-none"
        style={{
          width: CELL_W,
          bottom: mobile ? 2 : 22,
          left: 0,
          transform: `translateX(${underlineX}px)`,
          transition: 'transform 250ms ease',
        }}
        aria-hidden="true"
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Outlined Connect Button ("Hubungi saya ↗")
   ═══════════════════════════════════════════════════ */
function ConnectButton({
  label,
  onClick,
  className = '',
}: {
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center gap-5 border border-[#0F1D3A] rounded-[4px] h-[54px] px-6 text-[15px] font-medium text-[#0F1D3A] bg-transparent cursor-pointer transition-colors duration-200 hover:bg-[#0F1D3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F1D3A] ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        size={17}
        strokeWidth={2}
        className="transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
      />
    </button>
  );
}

/* ═══════════════════════════════════════════════════
   Mobile Full-screen Overlay
   ═══════════════════════════════════════════════════ */
function MobileMenu({
  isOpen,
  onClose,
  activeSection,
  navLabels,
  connectLabel,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeSection?: string;
  navLabels: Record<NavSection, string>;
  connectLabel: string;
}) {
  const handleNav = useCallback(
    (id: string) => {
      onClose();
      setTimeout(() => smoothScrollTo(id), 120);
    },
    [onClose],
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col bg-[#ADC8EE]"
        >
          {/* Top Bar matching mobile navbar */}
          <div
            className="flex items-center justify-between px-6 shrink-0 border-b border-[#0F1D3A]/15"
            style={{ height: NAVBAR_H_MOBILE }}
          >
            <span className="text-xl font-semibold text-[#0F1D3A] tracking-tight">
              {PROFILE_CONFIG.wordmark}
            </span>
            <button
              onClick={onClose}
              className="text-[#0F1D3A] cursor-pointer p-1"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>

          {/* Links and Actions */}
          <motion.nav
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut', delay: 0.05 }}
            className="flex flex-col items-center justify-center flex-1 gap-8 px-6"
          >
            {NAV_SECTIONS.map((section) => (
              <button
                key={section}
                onClick={() => handleNav(section)}
                className={`text-2xl tracking-wide text-[#0F1D3A] cursor-pointer transition-[font-weight] duration-200 ${
                  activeSection === section ? 'font-bold' : 'font-normal'
                }`}
              >
                {navLabels[section]}
              </button>
            ))}

            <div className="mt-2">
              <LanguageSwitch mobile />
            </div>

            <ConnectButton
              label={connectLabel}
              onClick={() => handleNav('contact')}
              className="mt-2"
            />
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════
   Navbar Component
   ═══════════════════════════════════════════════════ */
export interface NavbarProps {
  activeSection?: string;
  onOpenConnect?: () => void;
}

export function Navbar({ activeSection }: NavbarProps) {
  const { lang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const navLabels: Record<NavSection, string> = {
    about: lang === 'en' ? 'About' : 'Tentang',
    work: lang === 'en' ? 'Work' : 'Karya',
    journey: lang === 'en' ? 'Journey' : 'Perjalanan',
    music: lang === 'en' ? 'Music' : 'Musik',
  };

  const connectLabel = lang === 'en' ? "Let's connect ↗" : 'Hubungi saya ↗';

  // Spec #7: when contact is in view, keep 'music' underlined
  const resolvedActive =
    activeSection === 'contact' ? 'music' : activeSection;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isMobile && menuOpen) setMenuOpen(false);
  }, [isMobile, menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navHeight = isMobile ? NAVBAR_H_MOBILE : NAVBAR_H_DESKTOP;

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[100] flex items-center bg-[#ADC8EE] border-b border-[#0F1D3A]/15 select-none"
        style={{
          height: navHeight,
          backgroundColor: '#ADC8EE',
        }}
      >
        {/* ── Desktop Layout: Left Wordmark, Center Links + Language, Right Connect Button ── */}
        <div className="hidden md:flex items-center justify-between w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 h-full">
          {/* Left: wordmark */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xl font-semibold text-[#0F1D3A] tracking-tight shrink-0"
          >
            {PROFILE_CONFIG.wordmark}
          </a>

          {/* Center: nav links + right of center language switch */}
          <div className="flex items-center gap-10">
            <nav className="flex items-center gap-10">
              {NAV_SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => smoothScrollTo(section)}
                  className={`nav-link cursor-pointer ${
                    resolvedActive === section ? 'active' : ''
                  }`}
                  aria-current={resolvedActive === section ? 'true' : undefined}
                >
                  {navLabels[section]}
                </button>
              ))}
            </nav>

            <div className="ml-4">
              <LanguageSwitch />
            </div>
          </div>

          {/* Far Right: Outlined Connect Button */}
          <ConnectButton
            label={connectLabel}
            onClick={() => smoothScrollTo('contact')}
          />
        </div>

        {/* ── Mobile Layout ── */}
        <div className="flex md:hidden items-center justify-between w-full px-6 h-full">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xl font-semibold text-[#0F1D3A] tracking-tight"
          >
            {PROFILE_CONFIG.wordmark}
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            className="text-[#0F1D3A] cursor-pointer p-1"
            aria-label="Open menu"
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={resolvedActive}
        navLabels={navLabels}
        connectLabel={connectLabel}
      />
    </>
  );
}

export default Navbar;
