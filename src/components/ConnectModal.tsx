import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Check, Send, Github, Linkedin, Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

import { PROFILE_CONFIG } from '../data/profile';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const email = PROFILE_CONFIG.email;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F1D3A]/60 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-[#FBF8F2] rounded-2xl border border-[#0F1D3A]/15 shadow-2xl p-6 sm:p-8 z-10 text-[#0F1D3A]"
            role="dialog"
            aria-modal="true"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-lg text-[#0F1D3A]/60 hover:text-[#0F1D3A] hover:bg-[#0F1D3A]/5 transition-colors"
              aria-label={t.connectModal.close}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="font-mono text-xs text-[#0F1D3A]/60 tracking-wider uppercase">00 / Say Hello</span>
              <h3 className="text-2xl font-bold tracking-tight text-[#0F1D3A] mt-1">{t.connectModal.title}</h3>
              <p className="text-sm text-[#0F1D3A]/70 mt-1.5 leading-relaxed">{t.connectModal.subtitle}</p>
            </div>

            {/* Quick Email Copy Row */}
            <div className="flex items-center justify-between p-3.5 mb-6 rounded-xl bg-white border border-[#0F1D3A]/10 shadow-sm">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <div className="w-8 h-8 rounded-lg bg-[#ADC8EE]/40 flex items-center justify-center shrink-0 text-[#0F1D3A]">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#0F1D3A]/50 uppercase">{t.connectModal.emailLabel}</div>
                  <div className="text-sm font-medium text-[#0F1D3A] truncate">{email}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all shrink-0 flex items-center gap-1.5 ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0F1D3A] text-white hover:bg-[#0F1D3A]/90'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.connectModal.copySuccess}</span>
                  </>
                ) : (
                  <>
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Form */}
            {submitted ? (
              <div className="p-6 text-center bg-emerald-50 border border-emerald-200 rounded-xl">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-semibold text-emerald-900">{t.connectModal.formSent}</h4>
                <p className="text-xs text-emerald-700 mt-1">{PROFILE_CONFIG.firstName} will respond directly to your email.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-[#0F1D3A]/70 mb-1">
                    {t.connectModal.formName}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0F1D3A]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F1D3A] focus:border-transparent text-[#0F1D3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#0F1D3A]/70 mb-1">
                    {t.connectModal.formEmail}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0F1D3A]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F1D3A] focus:border-transparent text-[#0F1D3A]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#0F1D3A]/70 mb-1">
                    {t.connectModal.formMessage}
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={`Hey ${PROFILE_CONFIG.firstName}, let's collaborate on...`}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#0F1D3A]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F1D3A] focus:border-transparent text-[#0F1D3A] resize-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    {PROFILE_CONFIG.socials.map((s) => (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-[#0F1D3A]/70 hover:text-[#0F1D3A] hover:bg-[#0F1D3A]/5 transition-colors"
                        aria-label={`${PROFILE_CONFIG.name} on ${s.name} (opens in a new tab)`}
                      >
                        {s.name === 'GitHub' && <Github className="w-4 h-4" />}
                        {s.name === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                        {s.name === 'Instagram' && <Instagram className="w-4 h-4" />}
                      </a>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#0F1D3A] text-white text-xs font-semibold rounded-md hover:bg-[#0F1D3A]/90 transition-all flex items-center gap-2"
                  >
                    <span>{t.connectModal.formSend}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
