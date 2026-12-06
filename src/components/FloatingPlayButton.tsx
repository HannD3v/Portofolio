import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';

export const FloatingPlayButton: React.FC = () => {
  const { isPlaying, isPlayerOpen, togglePlayer } = useAudio();
  const { t } = useLanguage();

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <button
        onClick={togglePlayer}
        className={`relative w-13 h-13 rounded-full bg-white border-2 border-[#0F1D3A] shadow-xl flex items-center justify-center text-[#0F1D3A] hover:scale-108 active:scale-95 transition-all group ${
          isPlayerOpen ? 'ring-4 ring-[#F2C94C]/50' : ''
        }`}
        aria-label={t.player.togglePanel}
      >
        {isPlaying ? (
          // Animated musical note state
          <motion.div
            animate={{ rotate: [-8, 8, -8], scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="flex items-center justify-center"
          >
            <span className="text-xl font-bold font-serif text-[#0F1D3A] select-none">
              ♪
            </span>
          </motion.div>
        ) : (
          <Play className="w-5 h-5 fill-[#0F1D3A] text-[#0F1D3A] translate-x-0.5 group-hover:scale-110 transition-transform" />
        )}

        {/* Pulsing indicator when playing */}
        {isPlaying && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#F2C94C] border-2 border-white shadow-xs animate-ping" />
        )}
      </button>
    </motion.div>
  );
};
