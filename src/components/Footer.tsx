import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Mail, Check, Github, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE_CONFIG } from '../data/profile';
import { Reveal } from './Reveal';

interface FooterProps {
  onOpenConnect: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenConnect }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');

  const email = PROFILE_CONFIG.email;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // WIB (UTC+7)
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setLocalTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="w-full bg-[#0F1D3A] text-white pt-20 pb-12 border-t-4 border-[#F2C94C] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant Headline that scales and fades in on scroll */}
        <Reveal direction="up" delay={0.1} className="mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-[#F2C94C] mb-4">
            {t.footer.monoLabel}
          </div>
          <motion.h2
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] text-white leading-[0.94] max-w-4xl"
          >
            {t.footer.heading}
          </motion.h2>
          <p className="text-base sm:text-lg text-[#ADC8EE] mt-4 max-w-2xl leading-relaxed">
            {t.footer.subtext}
          </p>
        </Reveal>

        {/* Email & Connect Action Row */}
        <Reveal direction="up" delay={0.2} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-14 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="text-xl sm:text-2xl font-bold text-white hover:text-[#F2C94C] transition-colors underline decoration-2 underline-offset-8"
            >
              {email}
            </a>

            <button
              onClick={handleCopyEmail}
              className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md transition-all flex items-center gap-1.5 ${
                copied
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>{t.footer.copied}</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5" />
                  <span>{t.footer.copyEmail}</span>
                </>
              )}
            </button>
          </div>

          <button
            onClick={onOpenConnect}
            className="px-6 py-3.5 bg-[#F2C94C] text-[#0F1D3A] font-bold text-sm rounded-md hover:bg-yellow-400 transition-all self-start sm:self-auto shadow-md"
          >
            {t.nav.connect}
          </button>
        </Reveal>

        {/* Bottom Metadata & Social Row */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-white/60 font-mono">
          {/* Social Links */}
          <div className="flex items-center gap-4 text-white">
            {PROFILE_CONFIG.socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 transition-colors"
                aria-label={`${PROFILE_CONFIG.name} on ${s.name} (opens in a new tab)`}
              >
                {s.name === 'GitHub' && <Github className="w-4 h-4" />}
                {s.name === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                {s.name === 'Instagram' && <Instagram className="w-4 h-4" />}
              </a>
            ))}
          </div>

          {/* Time & Location */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{localTime ? `${localTime} WIB` : '12:00:00 WIB'} · {t.footer.localTime}</span>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-white/80 hover:text-white hover:underline transition-colors self-start md:self-auto"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Copyright: "© 2026 Moh. Khanapi. All rights reserved." */}
        <div className="mt-8 pt-6 border-t border-white/5 text-[11px] font-mono text-white/40 text-center sm:text-left">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
};
