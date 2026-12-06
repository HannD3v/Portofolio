import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { SpotifyTrack } from '../types';
import { DUMMY_SPOTIFY_TRACKS } from '../data/profile';

interface AudioContextType {
  tracks: SpotifyTrack[];
  currentTrack: SpotifyTrack;
  isPlaying: boolean;
  isPlayerOpen: boolean;
  progress: number; // 0 - 100
  currentTime: number; // seconds
  duration: number; // seconds
  volume: number; // 0 - 1
  togglePlay: () => void;
  playTrack: (track: SpotifyTrack) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (percentage: number) => void;
  setVolumeLevel: (val: number) => void;
  togglePlayer: () => void;
  openPlayer: () => void;
  closePlayer: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

const previewCache = new Map<string, string>();
for (const t of DUMMY_SPOTIFY_TRACKS) {
  if (t.previewUrl) previewCache.set(t.id, t.previewUrl);
}

async function resolvePreviewUrl(track: SpotifyTrack): Promise<string | null> {
  if (track.previewUrl) return track.previewUrl;
  const cached = previewCache.get(track.id);
  if (cached) return cached;

  try {
    const q = encodeURIComponent(`${track.artist} ${track.title}`);
    const res = await fetch(
      `https://itunes.apple.com/search?term=${q}&country=ID&media=music&entity=song&limit=1`,
    );
    if (res.ok) {
      const data = (await res.json()) as {
        results?: Array<{ previewUrl?: string }>;
      };
      const url = data.results?.[0]?.previewUrl;
      if (url) {
        previewCache.set(track.id, url);
        return url;
      }
    }
  } catch {
    // Ignore network lookup failure
  }
  return null;
}

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tracks, setTracks] = useState<SpotifyTrack[]>(DUMMY_SPOTIFY_TRACKS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [volume, setVolume] = useState(0.75);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = tracks[currentIndex] || tracks[0];

  // Create persistent HTMLAudioElement once
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = 0.75;
    audioRef.current = audio;

    const onTimeUpdate = () => {
      if (!audio.duration || Number.isNaN(audio.duration)) return;
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const onLoadedMetadata = () => {
      if (audio.duration && !Number.isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const onEnded = () => {
      setCurrentIndex((prev) => (prev + 1) % tracks.length);
      setIsPlaying(true);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.src = '';
    };
  }, [tracks.length]);

  // Sync audio source & playback when currentTrack or isPlaying changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    const syncPlayback = async () => {
      const url = await resolvePreviewUrl(currentTrack);
      if (cancelled || !audioRef.current) return;

      if (!url) {
        audio.pause();
        setIsPlaying(false);
        return;
      }

      if (audio.src !== url) {
        audio.src = url;
        audio.currentTime = 0;
        setCurrentTime(0);
        setProgress(0);
      }

      audio.volume = volume;

      if (isPlaying) {
        try {
          await audio.play();
        } catch {
          // Browser autoplay restriction until user gesture
          setIsPlaying(false);
        }
      } else {
        audio.pause();
      }
    };

    syncPlayback();

    return () => {
      cancelled = true;
    };
  }, [currentTrack, isPlaying]);

  // Keep volume in sync without reloading source
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const playTrack = useCallback((track: SpotifyTrack) => {
    setTracks((prev) => {
      const existingIdx = prev.findIndex((t) => t.id === track.id);
      if (existingIdx !== -1) {
        setCurrentIndex(existingIdx);
        return prev;
      }
      const next = [...prev, track];
      setCurrentIndex(next.length - 1);
      return next;
    });
    setIsPlaying(true);
    setIsPlayerOpen(true);
  }, []);

  const nextTrack = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  }, [tracks.length]);

  const prevTrack = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  }, [tracks.length]);

  const seek = useCallback((pct: number) => {
    const safePct = Math.max(0, Math.min(100, pct));
    const audio = audioRef.current;
    if (audio && audio.duration && !Number.isNaN(audio.duration)) {
      const targetSec = (safePct / 100) * audio.duration;
      audio.currentTime = targetSec;
      setCurrentTime(targetSec);
      setProgress(safePct);
    }
  }, []);

  const setVolumeLevel = useCallback((val: number) => {
    const safe = Math.max(0, Math.min(1, val));
    setVolume(safe);
    if (audioRef.current) {
      audioRef.current.volume = safe;
    }
  }, []);

  const togglePlayer = useCallback(() => setIsPlayerOpen((prev) => !prev), []);
  const openPlayer = useCallback(() => setIsPlayerOpen(true), []);
  const closePlayer = useCallback(() => setIsPlayerOpen(false), []);

  return (
    <AudioContext.Provider
      value={{
        tracks,
        currentTrack,
        isPlaying,
        isPlayerOpen,
        progress,
        currentTime,
        duration,
        volume,
        togglePlay,
        playTrack,
        nextTrack,
        prevTrack,
        seek,
        setVolumeLevel,
        togglePlayer,
        openPlayer,
        closePlayer,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = (): AudioContextType => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
