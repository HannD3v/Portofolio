import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, X, Music2 } from 'lucide-react';
import { useAudio } from '../context/AudioContext';
import { useLanguage } from '../context/LanguageContext';

export const MiniMusicPlayer: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    isPlayerOpen,
    progress,
    currentTime,
    duration,
    volume,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolumeLevel,
    closePlayer,
  } = useAudio();
  const { t } = useLanguage();

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = Math.floor(secs % 60);
    return `${mins}:${remainder < 10 ? '0' : ''}${remainder}`;
  };

  return (
    <AnimatePresence>
      {isPlayerOpen && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.94 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-20 right-4 sm:right-6 z-50 w-[320px] sm:w-[360px] bg-[#FBF8F2] rounded-2xl border-2 border-[#0F1D3A] shadow-2xl p-4 sm:p-5 text-[#0F1D3A]"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#0F1D3A]/10">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#0F1D3A] text-white flex items-center justify-center">
                <Music2 className="w-3.5 h-3.5" />
              </div>
              <span className="font-mono text-xs font-bold tracking-tight text-[#0F1D3A]">
                {t.player.title}
              </span>
            </div>

            {/* Equalizer animation when playing */}
            <div className="flex items-center gap-2">
              {isPlaying && (
                <div className="flex items-end gap-0.5 h-3">
                  <motion.div
                    animate={{ height: ['20%', '100%', '40%'] }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: 'easeInOut' }}
                    className="w-1 bg-[#F2C94C] rounded-full"
                  />
                  <motion.div
                    animate={{ height: ['70%', '30%', '90%'] }}
                    transition={{ repeat: Infinity, duration: 0.6, ease: 'easeInOut' }}
                    className="w-1 bg-[#0F1D3A] rounded-full"
                  />
                  <motion.div
                    animate={{ height: ['40%', '90%', '20%'] }}
                    transition={{ repeat: Infinity, duration: 0.9, ease: 'easeInOut' }}
                    className="w-1 bg-[#F2C94C] rounded-full"
                  />
                </div>
              )}
              <button
                onClick={closePlayer}
                className="p-1 rounded text-[#0F1D3A]/60 hover:text-[#0F1D3A] transition-colors"
                aria-label="Close music player"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Track Info & Vinyl Art */}
          <div className="flex items-center gap-3.5 mb-4">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-[#0F1D3A]/15 shadow-xs bg-[#0F1D3A]">
              <img
                src={currentTrack.albumArt}
                alt={currentTrack.album}
                className={`w-full h-full object-cover ${isPlaying ? 'animate-spin-slow' : ''}`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#FBF8F2] border border-[#0F1D3A]/30" />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-bold text-[#0F1D3A] truncate leading-tight">
                {currentTrack.title}
              </h4>
              <p className="text-xs text-[#0F1D3A]/70 truncate mt-0.5">
                {currentTrack.artist}
              </p>
              <div className="text-[10px] font-mono text-[#0F1D3A]/50 truncate mt-0.5">
                {currentTrack.album}
              </div>
            </div>
          </div>

          {/* Progress Bar & Scrubber */}
          <div className="mb-3">
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                seek(pos * 100);
              }}
              className="relative w-full h-2 bg-[#0F1D3A]/10 rounded-full overflow-hidden cursor-pointer group"
            >
              <div
                className="h-full bg-[#0F1D3A] rounded-full transition-all group-hover:bg-[#F2C94C]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-[#0F1D3A]/60 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between pt-1">
            {/* Volume Control */}
            <div className="flex items-center gap-1.5 w-24">
              <Volume2 className="w-3.5 h-3.5 text-[#0F1D3A]/60 shrink-0" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolumeLevel(parseFloat(e.target.value))}
                className="w-full h-1 bg-[#0F1D3A]/15 rounded-lg appearance-none cursor-pointer accent-[#0F1D3A]"
                aria-label={t.player.volume}
              />
            </div>

            {/* Transport Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevTrack}
                className="p-2 rounded-full text-[#0F1D3A] hover:bg-[#0F1D3A]/10 transition-colors"
                aria-label={t.player.prev}
              >
                <SkipBack className="w-4 h-4 fill-current" />
              </button>

              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-[#0F1D3A] text-white flex items-center justify-center hover:bg-[#0F1D3A]/90 hover:scale-105 active:scale-95 transition-all shadow-md"
                aria-label={isPlaying ? t.player.pause : t.player.play}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current translate-x-0.5" />
                )}
              </button>

              <button
                onClick={nextTrack}
                className="p-2 rounded-full text-[#0F1D3A] hover:bg-[#0F1D3A]/10 transition-colors"
                aria-label={t.player.next}
              >
                <SkipForward className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
