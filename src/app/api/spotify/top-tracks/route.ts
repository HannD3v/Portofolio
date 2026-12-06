import { fetchServerTopTracks } from '@/src/lib/spotifyServer';
import { DUMMY_SPOTIFY_TRACKS } from '@/src/data/profile';

export async function GET() {
  try {
    const response = await fetchServerTopTracks();

    if (!response || !response.items) {
      return Response.json({
        tracks: DUMMY_SPOTIFY_TRACKS,
      });
    }

    interface SpotifyApiTrack {
      id: string;
      name: string;
      artists: { name: string }[];
      album: {
        name: string;
        images: { url: string }[];
      };
      duration_ms: number;
      external_urls: {
        spotify: string;
      };
    }

    const tracks = response.items.slice(0, 10).map((track: SpotifyApiTrack) => ({
      id: track.id,
      title: track.name,
      artist: track.artists.map((_artist) => _artist.name).join(', '),
      album: track.album.name,
      albumArt: track.album.images[0]?.url || DUMMY_SPOTIFY_TRACKS[0].albumArt,
      durationMs: track.duration_ms,
      spotifyUrl: track.external_urls.spotify,
    }));

    return Response.json({ tracks });
  } catch (error) {
    console.error('Spotify top tracks route error:', error);
    return Response.json({
      tracks: DUMMY_SPOTIFY_TRACKS,
    });
  }
}
