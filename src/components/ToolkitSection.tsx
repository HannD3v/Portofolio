import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code,
  Palette,
  Terminal,
  Shield,
  Cpu,
  Layers,
  Server,
  Sparkles,
  Video,
  Scissors,
  Music,
  Image,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DUMMY_DEV_TOOLS, DUMMY_CREATIVE_TOOLS } from '../data/profile';
import { ToolItem } from '../types';
import { Reveal } from './Reveal';

export const ToolkitSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'dev' | 'creative'>('dev');
  const [selectedTool, setSelectedTool] = useState<ToolItem>(DUMMY_DEV_TOOLS[4]); // React default

  const currentTools = activeTab === 'dev' ? DUMMY_DEV_TOOLS : DUMMY_CREATIVE_TOOLS;

  const renderIcon = (iconType: string, color: string) => {
    const props = { className: 'w-6 h-6', style: { color } };
    switch (iconType) {
      case 'code':
        return <Code {...props} />;
      case 'palette':
        return <Palette {...props} />;
      case 'terminal':
        return <Terminal {...props} />;
      case 'shield':
        return <Shield {...props} />;
      case 'cpu':
        return <Cpu {...props} />;
      case 'layers':
        return <Layers {...props} />;
      case 'server':
        return <Server {...props} />;
      case 'sparkles':
        return <Sparkles {...props} />;
      case 'video':
        return <Video {...props} />;
      case 'scissors':
        return <Scissors {...props} />;
      case 'music':
        return <Music {...props} />;
      case 'image':
        return <Image {...props} />;
      default:
        return <Code {...props} />;
    }
  };

  return (
    <section
      id="toolkit"
      className="relative w-full bg-[#E3E9F2] text-[#0F1D3A] py-20 lg:py-28 border-b border-[#0F1D3A]/15 overflow-hidden transition-colors duration-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row with Tab Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            {/* Sliding section label */}
            <Reveal direction="right" delay={0.1}>
              <div className="font-mono text-xs uppercase tracking-wider text-[#0F1D3A]/60 mb-2 flex items-center gap-2">
                <span className="w-4 h-px bg-[#0F1D3A]/40 inline-block" />
                <span>{t.toolkit.monoLabel}</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F1D3A]">
                  {t.toolkit.heading}
                </h2>
                {/* Rotating yellow sun icon */}
                <span
                  className="animate-spin-slow text-[#F2C94C] text-2xl select-none inline-block shrink-0"
                  title="Tools in orbit"
                >
                  ☀
                </span>
              </div>
              <p className="text-base text-[#0F1D3A]/80 mt-2 leading-relaxed">
                {t.toolkit.subtitle}
              </p>
            </Reveal>
          </div>

          {/* Pill Tabs with layoutId indicator */}
          <Reveal direction="up" delay={0.25} className="self-start md:self-auto shrink-0">
            <div className="flex items-center bg-[#F7F2EA] p-1.5 rounded-xl border border-[#0F1D3A]/15 shadow-xs">
              <button
                onClick={() => {
                  setActiveTab('dev');
                  setSelectedTool(DUMMY_DEV_TOOLS[0]);
                }}
                className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === 'dev' ? 'text-[#0F1D3A]' : 'text-[#0F1D3A]/60 hover:text-[#0F1D3A]'
                }`}
              >
                {activeTab === 'dev' && (
                  <motion.div
                    layoutId="activeToolTabIndicator"
                    className="absolute inset-0 bg-white rounded-lg shadow-xs border border-[#0F1D3A]/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{t.toolkit.tabDev}</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('creative');
                  setSelectedTool(DUMMY_CREATIVE_TOOLS[0]);
                }}
                className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeTab === 'creative' ? 'text-[#0F1D3A]' : 'text-[#0F1D3A]/60 hover:text-[#0F1D3A]'
                }`}
              >
                {activeTab === 'creative' && (
                  <motion.div
                    layoutId="activeToolTabIndicator"
                    className="absolute inset-0 bg-white rounded-lg shadow-xs border border-[#0F1D3A]/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{t.toolkit.tabCreative}</span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Small Hint Text */}
        <Reveal direction="up" delay={0.15}>
          <div className="flex items-center gap-2 text-xs font-mono text-[#0F1D3A]/65 mb-6">
            <Info className="w-3.5 h-3.5" />
            <span>{t.toolkit.hint}</span>
          </div>
        </Reveal>

        {/* Grid of Tool Cards (4 cols desktop, 2 cols mobile) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 mb-8"
          >
            {currentTools.map((tool, idx) => {
              const isSelected = selectedTool.id === tool.id;
              return (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.15 } }}
                  onClick={() => setSelectedTool(tool)}
                  className={`cursor-pointer rounded-xl p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-2 border-[#0F1D3A] shadow-md ring-2 ring-[#0F1D3A]/10'
                      : 'bg-[#FBF8F2] border border-[#0F1D3A]/15 hover:border-[#0F1D3A]/40 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-[#0F1D3A]/5 border border-[#0F1D3A]/10">
                      {renderIcon(tool.iconType, tool.color)}
                    </div>
                    {isSelected && (
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0F1D3A] text-white">
                        Active
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#0F1D3A] tracking-tight">
                      {tool.name}
                    </h3>
                    <div className="text-xs text-[#0F1D3A]/60 font-mono mt-0.5">
                      {tool.category === 'dev' ? 'Engineering' : 'Creative Studio'}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Selected Tool Usage Detail Callout */}
        <Reveal direction="up" delay={0.2}>
          <motion.div
            layout
            className="bg-white rounded-2xl border-2 border-[#0F1D3A] p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-[#E3E9F2] border border-[#0F1D3A]/15 flex items-center justify-center shrink-0">
                {renderIcon(selectedTool.iconType, selectedTool.color)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xl font-extrabold text-[#0F1D3A]">
                    {selectedTool.name}
                  </h4>
                  <span className="text-xs font-mono bg-[#F2C94C]/40 text-[#0F1D3A] font-bold px-2 py-0.5 rounded-sm">
                    {t.toolkit.inUseSince}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#0F1D3A]/85 mt-1 max-w-3xl leading-relaxed">
                  {selectedTool.usageDescription[language]}
                </p>
              </div>
            </div>

            <div className="text-xs font-mono text-[#0F1D3A]/60 shrink-0 self-end sm:self-center">
              khanapi.dev/toolkit
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};
