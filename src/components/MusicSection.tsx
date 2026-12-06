import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, ExternalLink, Disc3, Radio } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAudio } from '../context/AudioContext';
import {
  DUMMY_SPOTIFY_TRACKS,
  DUMMY_SPOTIFY_ARTISTS,
  SPOTIFY_PLAYLIST_ID,
} from '../data/profile';
import { SpotifyTrack, SpotifyArtist } from '../types';
import { Reveal } from './Reveal';

export const MusicSection: React.FC = () => {
  const { t } = useLanguage();
  const { currentTrack, isPlaying, playTrack, togglePlay } = useAudio();
  const [activeTab, setActiveTab] = useState<'tracks' | 'artists'>('tracks');
  const [syncedTrack, setSyncedTrack] = useState<SpotifyTrack>(DUMMY_SPOTIFY_TRACKS[0]);
  const [spotifyIsPlaying, setSpotifyIsPlaying] = useState<boolean>(false);
  const [topTracks, setTopTracks] = useState<SpotifyTrack[]>(DUMMY_SPOTIFY_TRACKS);
  const [topArtists, setTopArtists] = useState<SpotifyArtist[]>(DUMMY_SPOTIFY_ARTISTS);

  useEffect(() => {
    const fetchSpotify = async () => {
      try {
        const [npRes, trRes, arRes] = await Promise.all([
          fetch('/api/spotify/now-playing'),
          fetch('/api/spotify/top-tracks'),
          fetch('/api/spotify/top-artists'),
        ]);

        if (npRes.ok) {
          const npData = await npRes.json();
          if (npData && npData.item) {
            setSyncedTrack(npData.item);
            setSpotifyIsPlaying(Boolean(npData.isPlaying));
          }
        }

        if (trRes.ok) {
          const trData = await trRes.json();
          if (trData && Array.isArray(trData.tracks) && trData.tracks.length > 0) {
            setTopTracks(trData.tracks);
          }
        }

        if (arRes.ok) {
          const arData = await arRes.json();
          if (arData && Array.isArray(arData.artists) && arData.artists.length > 0) {
            setTopArtists(arData.artists);
          }
        }
      } catch {
        // Fallback intact
      }
    };

    fetchSpotify();
    const interval = setInterval(fetchSpotify, 30000);
    return () => clearInterval(interval);
  }, []);

  const displayNowPlaying = isPlaying ? currentTrack : syncedTrack;
  const showActivePlaying = isPlaying || spotifyIsPlaying;

  return (
    <section
      id="music"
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
                <span>{t.music.monoLabel}</span>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="flex items-center gap-3">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F1D3A]">
                  {t.music.heading}
                </h2>
                <div className="p-1.5 rounded-full bg-[#0F1D3A] text-[#F2C94C] shadow-xs">
                  <Disc3 className="w-5 h-5 animate-spin-slow" />
                </div>
              </div>
              <p className="text-base sm:text-lg text-[#0F1D3A]/80 leading-relaxed mt-2">
                {t.music.subtitle}
              </p>
            </Reveal>
          </div>

          <Reveal direction="up" delay={0.25} className="lg:col-span-5 flex flex-col sm:items-end justify-between">
            {/* Pill tabs for Top Tracks / Top Artists */}
            <div className="flex items-center bg-[#E3E9F2] p-1 rounded-xl border border-[#0F1D3A]/15 shadow-xs">
              <button
                onClick={() => setActiveTab('tracks')}
                className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  activeTab === 'tracks' ? 'text-[#0F1D3A]' : 'text-[#0F1D3A]/60 hover:text-[#0F1D3A]'
                }`}
              >
                {activeTab === 'tracks' && (
                  <motion.div
                    layoutId="musicTabIndicator"
                    className="absolute inset-0 bg-white rounded-lg shadow-xs"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{t.music.topTracks}</span>
              </button>

              <button
                onClick={() => setActiveTab('artists')}
                className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  activeTab === 'artists' ? 'text-[#0F1D3A]' : 'text-[#0F1D3A]/60 hover:text-[#0F1D3A]'
                }`}
              >
                {activeTab === 'artists' && (
                  <motion.div
                    layoutId="musicTabIndicator"
                    className="absolute inset-0 bg-white rounded-lg shadow-xs"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{t.music.topArtists}</span>
              </button>
            </div>

            <div className="text-[11px] font-mono text-[#0F1D3A]/50 mt-3 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t.music.mockNotice}</span>
            </div>
          </Reveal>
        </div>

        {/* Featured Now-Playing Hero Banner with Spinning Vinyl Animation */}
        <Reveal direction="up" delay={0.2}>
          <div className="bg-[#0F1D3A] text-white rounded-2xl p-6 sm:p-8 lg:p-10 mb-12 shadow-xl border-2 border-[#0F1D3A] overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* Left: Spinning Vinyl Record */}
              <div className="lg:col-span-4 flex items-center justify-center">
                <div className="relative w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
                  {/* Vinyl record platter */}
                  <div
                    className={`absolute inset-0 rounded-full bg-[#050B17] border-4 border-[#1E293B] shadow-2xl flex items-center justify-center ${
                      isPlaying ? 'animate-spin-slow' : ''
                    }`}
                    style={{
                      backgroundImage:
                        'radial-gradient(circle, #0F1D3A 18%, #050B17 19%, #1E293B 20%, #050B17 40%, #1E293B 41%, #050B17 60%, #1E293B 61%, #050B17 80%)',
                    }}
                  >
                    {/* Center album art label */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-[#050B17] shadow-inner relative flex items-center justify-center">
                      <img
                        src={displayNowPlaying.albumArt}
                        alt={displayNowPlaying.album}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute w-4 h-4 rounded-full bg-[#050B17] border-2 border-white/50" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Now Playing Track Info & CTA */}
              <div className="lg:col-span-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#F2C94C] font-bold">
                    {showActivePlaying ? `● ${t.music.nowPlaying}` : `○ ${t.music.lastPlayed}`}
                  </span>
                  <span className="text-white/40">·</span>
                  <span className="text-xs text-white/60 font-mono">Spotify Live Sync</span>
                </div>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-2 leading-tight">
                  {displayNowPlaying.title}
                </h3>
                <div className="text-lg sm:text-xl font-semibold text-[#ADC8EE] mb-1">
                  {displayNowPlaying.artist}
                </div>
                <p className="text-xs sm:text-sm text-white/60 font-mono mb-6">
                  Album: {displayNowPlaying.album}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => {
                      if (currentTrack.id === displayNowPlaying.id && isPlaying) {
                        togglePlay();
                      } else {
                        playTrack(displayNowPlaying);
                      }
                    }}
                    className="px-6 py-3 bg-[#F2C94C] text-[#0F1D3A] font-bold text-sm rounded-md hover:bg-yellow-400 transition-all flex items-center gap-2 shadow-md active:scale-95"
                  >
                    {isPlaying && currentTrack.id === displayNowPlaying.id ? (
                      <>
                        <Pause className="w-4 h-4 fill-current" />
                        <span>{t.music.pauseSong}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current translate-x-0.5" />
                        <span>{t.music.playSong}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={displayNowPlaying.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-md transition-all flex items-center gap-2 border border-white/15"
                  >
                    <span>{t.music.listenOnSpotify}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Tab 1: Top Tracks Grid / List */}
        {activeTab === 'tracks' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topTracks.map((track, idx) => {
              const isCurrent = currentTrack.id === track.id && isPlaying;
              return (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  onClick={() => playTrack(track)}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all cursor-pointer group ${
                    isCurrent
                      ? 'bg-white border-2 border-[#0F1D3A] shadow-md ring-2 ring-[#0F1D3A]/10'
                      : 'bg-[#FBF8F2] border-[#0F1D3A]/15 hover:bg-white hover:border-[#0F1D3A]/30 shadow-xs'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#0F1D3A]/40 w-5">
                      0{idx + 1}
                    </span>
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-[#0F1D3A]/10">
                      <img
                        src={track.albumArt}
                        alt={track.album}
                        className={`w-full h-full object-cover ${isCurrent ? 'animate-spin-slow' : ''}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-[#0F1D3A] truncate group-hover:text-[#1E3A8A] transition-colors">
                        {track.title}
                      </h4>
                      <p className="text-xs text-[#0F1D3A]/70 truncate">{track.artist}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 ml-2">
                    <button
                      className="w-8 h-8 rounded-full bg-[#0F1D3A] text-white flex items-center justify-center group-hover:scale-105 transition-transform"
                      aria-label="Play song"
                    >
                      {isCurrent ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Tab 2: Top Artists Cards */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {topArtists.map((artist, idx) => (
              <motion.a
                key={artist.name}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                href={artist.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FBF8F2] rounded-xl p-5 border border-[#0F1D3A]/15 hover:border-[#0F1D3A]/40 hover:shadow-md transition-all flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-[#0F1D3A]/20 shadow-xs group-hover:scale-105 transition-transform">
                  <img
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="text-lg font-bold text-[#0F1D3A] tracking-tight group-hover:text-[#1E3A8A] transition-colors">
                  {artist.name}
                </h4>
                <div className="text-xs text-[#0F1D3A]/70 font-mono mt-0.5 mb-3">
                  {artist.role}
                </div>
                <div className="flex flex-wrap justify-center gap-1 mt-auto">
                  {artist.genres.map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-[#E3E9F2] text-[#0F1D3A]"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* Embedded Real Spotify Playlist */}
        <Reveal direction="up" delay={0.2} className="mt-12">
          <div className="rounded-2xl overflow-hidden border-2 border-[#0F1D3A]/15 bg-[#0F1D3A] shadow-lg">
            <iframe
              title="Spotify Embed: Top Tracks Playlist"
              src={`https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?utm_source=generator&theme=0`}
              width="100%"
              height="360"
              style={{ minHeight: '360px', border: 0 }}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
