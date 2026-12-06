import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DUMMY_PROJECTS } from '../data/projects';
import { Project, ProjectCategory } from '../types';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

export const SelectedWorkSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState<ProjectCategory>('All');
  const [expandedIndex, setExpandedIndex] = useState(false);
  const [selectedModalProject, setSelectedModalProject] = useState<Project | null>(null);

  const featuredProjects = DUMMY_PROJECTS.filter((p) => p.featured);
  const currentFeatured = featuredProjects[featuredIndex] ?? DUMMY_PROJECTS[0];

  const filteredList = DUMMY_PROJECTS.filter((p) => {
    if (categoryFilter === 'All') return true;
    return p.category === categoryFilter;
  });

  const visibleList = expandedIndex ? filteredList : filteredList.slice(0, 5);

  const categories: ProjectCategory[] = ['All', 'Web'];

  return (
    <section
      id="work"
      className="relative w-full bg-[#F7F2EA] text-[#0F1D3A] py-20 lg:py-28 border-b border-[#0F1D3A]/15 overflow-hidden transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            {/* Sliding section label */}
            <Reveal direction="right" delay={0.1}>
              <div className="font-mono text-xs uppercase tracking-wider text-[#0F1D3A]/60 mb-2 flex items-center gap-2">
                <span className="w-4 h-px bg-[#0F1D3A]/40 inline-block" />
                <span>{t.work.monoLabel}</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[0.95] text-[#0F1D3A]">
                <span>{t.work.heading} </span>
                <span className="font-serif italic font-normal text-5xl sm:text-6xl lg:text-7xl">
                  {t.work.headingItalic}
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.25} className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#0F1D3A]/80 leading-relaxed">
              {t.work.subtitle}
            </p>
          </Reveal>
        </div>

        {/* ========================================================= */}
        {/* Featured Project Showcase                                 */}
        {/* ========================================================= */}
        {currentFeatured && (
          <div className="mb-24">
            {/* Tab Row */}
            <div className="flex items-center gap-2 sm:gap-6 border-b border-[#0F1D3A]/15 overflow-x-auto pb-px mb-8 scrollbar-none">
              {featuredProjects.map((proj, idx) => {
                const isActive = featuredIndex === idx;
                return (
                  <button
                    key={proj.id}
                    onClick={() => setFeaturedIndex(idx)}
                    className={`relative py-3 px-2.5 sm:px-3 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors flex items-center gap-2 cursor-pointer ${
                      isActive ? 'text-[#0F1D3A]' : 'text-[#0F1D3A]/50 hover:text-[#0F1D3A]'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#0F1D3A]/60">{proj.number}</span>
                    <span>{proj.title}</span>

                    {isActive && (
                      <motion.div
                        layoutId="activeFeaturedTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#0F1D3A]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Featured Project Panel (Animated crossfade) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentFeatured.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#FBF8F2] rounded-2xl border-2 border-[#0F1D3A]/15 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Left Column: Project screenshot in light-blue panel with clip-path reveal */}
                <div className="lg:col-span-7">
                  <div
                    onClick={() => setSelectedModalProject(currentFeatured)}
                    className="rounded-xl overflow-hidden border border-[#0F1D3A]/15 bg-[#E3E9F2] p-2.5 sm:p-3 shadow-inner cursor-pointer group"
                  >
                    <motion.div
                      initial={{ clipPath: 'inset(10% 10% 10% 10% round 8px)' }}
                      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 8px)' }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="relative overflow-hidden rounded-lg aspect-video bg-[#0F1D3A]"
                    >
                      <img
                        src={currentFeatured.image}
                        alt={currentFeatured.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-[#0F1D3A]/0 group-hover:bg-[#0F1D3A]/20 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white text-[#0F1D3A] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                          <span>{t.work.takeCloserLook}</span>
                        </span>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Right Column: Project details */}
                <div className="lg:col-span-5 flex flex-col justify-between py-2">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[#0F1D3A]/60 mb-2">
                      {currentFeatured.category} · {currentFeatured.year}
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1D3A] mb-2">
                      {currentFeatured.title}
                    </h3>
                    <div className="text-base font-semibold text-[#0F1D3A]/90 mb-3">
                      {currentFeatured.tagline[language]}
                    </div>
                    <p className="text-sm sm:text-base text-[#0F1D3A]/75 leading-relaxed mb-6">
                      {currentFeatured.shortDescription[language]}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {currentFeatured.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-[#E3E9F2] text-[#0F1D3A] border border-[#0F1D3A]/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => setSelectedModalProject(currentFeatured)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F1D3A] border-b-2 border-[#0F1D3A] pb-0.5 hover:text-[#0F1D3A]/70 hover:border-[#0F1D3A]/70 transition-all group cursor-pointer"
                    >
                      <span>{t.work.takeCloserLook}</span>
                    </button>

                    {currentFeatured.githubUrl && currentFeatured.githubUrl !== '#' && (
                      <a
                        href={currentFeatured.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#0F1D3A] text-white text-xs font-semibold rounded-md hover:bg-[#0F1D3A]/90 transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{t.work.viewSource}</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* ========================================================= */}
        {/* The Project Index List: "More things I've made"           */}
        {/* ========================================================= */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F1D3A]">
              {t.work.indexHeading}
            </h3>

            {/* Category Filter Pills (Functional Buttons) */}
            <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-[#0F1D3A]/15 self-start sm:self-auto shadow-xs">
              {categories.map((cat) => {
                const isActive = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0F1D3A] text-white shadow-xs'
                        : 'text-[#0F1D3A]/60 hover:text-[#0F1D3A]'
                    }`}
                  >
                    {cat === 'All' ? t.work.filterAll : t.work.filterWeb}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Table / Row List with staggered slide-in on scroll */}
          <div className="divide-y divide-[#0F1D3A]/10 border-y border-[#0F1D3A]/15 bg-[#FBF8F2] rounded-xl overflow-hidden shadow-xs">
            <AnimatePresence>
              {visibleList.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedModalProject(project)}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 hover:bg-white transition-colors cursor-pointer gap-4"
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#0F1D3A]/50 group-hover:text-[#0F1D3A] transition-colors mt-0.5 sm:mt-0">
                      {project.number} /
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base sm:text-lg font-bold text-[#0F1D3A] tracking-tight group-hover:translate-x-0.5 transition-transform">
                          {project.title}
                        </h4>
                        <span className="font-mono text-[11px] text-[#0F1D3A]/60 bg-[#E3E9F2] px-2 py-0.5 rounded-sm">
                          {project.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#0F1D3A]/70 truncate mt-0.5 max-w-xl">
                        {project.shortDescription[language]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    {project.githubUrl && project.githubUrl !== '#' && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#0F1D3A]/20 text-xs font-semibold text-[#0F1D3A] hover:bg-[#0F1D3A] hover:text-white transition-colors"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    <span className="font-mono text-xs text-[#0F1D3A]/50">
                      {project.year}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-[#0F1D3A]/20 flex items-center justify-center text-[#0F1D3A] group-hover:bg-[#0F1D3A] group-hover:text-white group-hover:border-[#0F1D3A] transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Expand button only if there are more than 5 projects */}
          {filteredList.length > 5 && (
            <div className="mt-6">
              <button
                onClick={() => setExpandedIndex(!expandedIndex)}
                className="w-full py-4 bg-transparent hover:bg-white text-[#0F1D3A] border-2 border-[#0F1D3A] text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-xs active:scale-[0.99] cursor-pointer"
              >
                <span>{expandedIndex ? t.work.collapseProjects : t.work.browseAll}</span>
                {expandedIndex ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal (rendered via portal above navbar, centered) */}
      <ProjectModal
        project={selectedModalProject}
        onClose={() => setSelectedModalProject(null)}
      />
    </section>
  );
};
