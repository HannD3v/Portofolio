export type Language = 'en' | 'id';

export type ProjectCategory = 'All' | 'Web' | 'Desktop' | 'Music';

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: {
    en: string;
    id: string;
  };
  shortDescription: {
    en: string;
    id: string;
  };
  fullDescription: {
    en: string;
    id: string;
  };
  category: 'Web' | 'Desktop' | 'Music';
  techStack: string[];
  keyFeatures: {
    en: string[];
    id: string[];
  };
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  year: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'dev' | 'creative';
  color: string;
  iconType: string;
  usageDescription: {
    en: string;
    id: string;
  };
}

export interface TimelineEntry {
  period: string;
  label: string;
  title: {
    en: string;
    id: string;
  };
  description: {
    en: string;
    id: string;
  };
}

export interface JourneyEntry {
  id: string;
  number: string;
  organization: string;
  role: {
    en: string;
    id: string;
  };
  period: string;
  badge: {
    en: string;
    id: string;
  } | string;
  description: {
    en: string;
    id: string;
  };
  link?: string;
  linkText?: string;
}

export interface SpotifyTrack {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  durationMs: number;
  previewUrl?: string;
  isPlaying?: boolean;
  playedAt?: string;
  spotifyUrl: string;
}

export interface SpotifyArtist {
  name: string;
  role: string;
  image: string;
  genres: string[];
  spotifyUrl: string;
}
