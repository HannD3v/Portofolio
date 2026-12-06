import { fetchServerNowPlaying } from '@/src/lib/spotifyServer';
import { DUMMY_SPOTIFY_TRACKS } from '@/src/data/profile';

export async function GET() {
  try {
    const song = await fetchServerNowPlaying();

    if (!song || !song.item) {
      // Fallback response with realistic offline cache
      return Response.json({
        isPlaying: false,
        item: DUMMY_SPOTIFY_TRACKS[0],
      });
    }

    const isPlaying = song.is_playing;
    const title = song.item.name;
    const artist = song.item.artists.map((_artist: { name: string }) => _artist.name).join(', ');
    const album = song.item.album.name;
    const albumArt = song.item.album.images[0]?.url || DUMMY_SPOTIFY_TRACKS[0].albumArt;
    const spotifyUrl = song.item.external_urls.spotify;
    const durationMs = song.item.duration_ms;

    return Response.json({
      isPlaying,
      item: {
        id: song.item.id,
        title,
        artist,
        album,
        albumArt,
        durationMs,
        spotifyUrl,
      },
    });
  } catch (error) {
    console.error('Spotify route error:', error);
    return Response.json({
      isPlaying: false,
      item: DUMMY_SPOTIFY_TRACKS[0],
    });
  }
}
