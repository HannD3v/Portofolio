/**
 * Spotify Web API integration with refresh token flow
 * Fallback to local curated playlist data when API credentials are not set
 */
import { DUMMY_SPOTIFY_TRACKS, DUMMY_SPOTIFY_ARTISTS } from '../data/profile';
import { SpotifyTrack, SpotifyArtist } from '../types';

export interface SpotifyNowPlayingResponse {
  isPlaying: boolean;
  item: SpotifyTrack;
}

export interface SpotifyTopTracksResponse {
  tracks: SpotifyTrack[];
}

export interface SpotifyTopArtistsResponse {
  artists: SpotifyArtist[];
}

/**
 * Client-side Spotify fetcher that queries /api/spotify/* endpoints if configured,
 * and seamlessly falls back to rich mock data if env variables or network are unavailable.
 */
export async function getNowPlaying(): Promise<SpotifyNowPlayingResponse> {
  try {
    const res = await fetch('/api/spotify/now-playing');
    if (res.ok) {
      const data = await res.json();
      if (data && data.item) {
        return data;
      }
    }
  } catch {
    // Graceful fallback to static cache
  }

  return {
    isPlaying: true,
    item: DUMMY_SPOTIFY_TRACKS[0],
  };
}

export async function getTopTracks(): Promise<SpotifyTopTracksResponse> {
  try {
    const res = await fetch('/api/spotify/top-tracks');
    if (res.ok) {
      const data = await res.json();
      if (data && data.tracks && data.tracks.length > 0) {
        return data;
      }
    }
  } catch {
    // Graceful fallback to static cache
  }

  return {
    tracks: DUMMY_SPOTIFY_TRACKS,
  };
}

export async function getTopArtists(): Promise<SpotifyTopArtistsResponse> {
  try {
    const res = await fetch('/api/spotify/top-artists');
    if (res.ok) {
      const data = await res.json();
      if (data && data.artists && data.artists.length > 0) {
        return data;
      }
    }
  } catch {
    // Graceful fallback to static cache
  }

  return {
    artists: DUMMY_SPOTIFY_ARTISTS,
  };
}
