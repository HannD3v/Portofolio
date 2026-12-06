import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github, Code, CheckCircle2 } from 'lucide-react';
import { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const { t, language } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  const hasLiveUrl = Boolean(project?.liveUrl && project.liveUrl !== '#');
  const hasGithubUrl = Boolean(project?.githubUrl && project.githubUrl !== '#');

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F1D3A]/65 backdrop-blur-sm"
          />

          {/* Modal Dialog — perfectly centered above navbar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className="relative w-full max-w-4xl bg-[#FBF8F2] rounded-2xl border-2 border-[#0F1D3A]/20 shadow-2xl overflow-hidden z-10 text-[#0F1D3A] max-h-[86vh] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            {/* Top header bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#0F1D3A]/10 bg-white/70 shrink-0">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-sm bg-[#0F1D3A] text-white">
                  {project.number}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-[#0F1D3A]/60">
                  {project.category} · {project.year}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-[#0F1D3A]/60 hover:text-[#0F1D3A] hover:bg-[#0F1D3A]/5 transition-colors cursor-pointer"
                aria-label={t.work.closeModal}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body: Two-column layout */}
            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column: Project Screenshot in light panel */}
                <div className="lg:col-span-6">
                  <div className="rounded-xl overflow-hidden border border-[#0F1D3A]/15 bg-[#E3E9F2] p-2.5 shadow-sm">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto aspect-video object-cover rounded-lg shadow-xs"
                    />
                  </div>

                  {/* External Links */}
                  {(hasLiveUrl || hasGithubUrl) && (
                    <div className="flex items-center gap-3 mt-4">
                      {hasLiveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-2.5 px-4 bg-[#0F1D3A] text-white text-xs font-semibold rounded-md hover:bg-[#0F1D3A]/90 transition-all flex items-center justify-center gap-1.5"
                        >
                          <span>{t.work.viewLiveDemo}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {hasGithubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${
                            hasLiveUrl
                              ? 'py-2.5 px-4 bg-white border border-[#0F1D3A]/20 text-[#0F1D3A] hover:bg-[#0F1D3A]/5'
                              : 'flex-1 py-2.5 px-4 bg-[#0F1D3A] text-white hover:bg-[#0F1D3A]/90'
                          } text-xs font-semibold rounded-md transition-all flex items-center justify-center gap-1.5`}
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>{t.work.viewSource}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Column: Deskripsi Project */}
                <div className="lg:col-span-6 flex flex-col">
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1D3A] mb-1"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-[#0F1D3A]/70 mb-5">
                    {project.tagline[language]}
                  </p>

                  {/* Deskripsi Project Heading */}
                  <div className="mb-4">
                    <h4 className="font-bold text-base text-[#0F1D3A] mb-2">
                      {t.work.modalHeading}
                    </h4>
                    <p className="text-sm text-[#0F1D3A]/85 leading-relaxed bg-[#F7F2EA] p-4 rounded-xl border border-[#0F1D3A]/10">
                      {project.fullDescription[language]}
                    </p>
                  </div>

                  {/* Two Light-Gray Info Cards (Tech Stack & Key Features) */}
                  <div className="grid grid-cols-1 gap-3.5 mt-2">
                    {/* Info Card 1: Tech Stack */}
                    <div className="bg-[#E3E9F2]/75 rounded-xl p-4 border border-[#0F1D3A]/10">
                      <div className="flex items-center gap-2 mb-2 font-mono text-xs font-bold text-[#0F1D3A]">
                        <Code className="w-3.5 h-3.5" />
                        <span>{t.work.modalStack}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-white/90 text-xs font-medium rounded-md border border-[#0F1D3A]/10 text-[#0F1D3A]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Info Card 2: Key Features */}
                    <div className="bg-[#E3E9F2]/75 rounded-xl p-4 border border-[#0F1D3A]/10">
                      <div className="flex items-center gap-2 mb-2 font-mono text-xs font-bold text-[#0F1D3A]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{t.work.modalFeatures}</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#0F1D3A]/80">
                        {project.keyFeatures[language].map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#0F1D3A]/40 mt-0.5">•</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
