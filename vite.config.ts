import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';

function spotifyApiPlugin(env: Record<string, string>): Plugin {
  const clientId = env.SPOTIFY_CLIENT_ID || '';
  const clientSecret = env.SPOTIFY_CLIENT_SECRET || '';
  const refreshToken = env.SPOTIFY_REFRESH_TOKEN || '';
  const directAccessToken = env.SPOTIFY_ACCESS_TOKEN || '';

  const hasRefreshFlow =
    Boolean(clientId) &&
    Boolean(clientSecret) &&
    Boolean(refreshToken) &&
    !clientId.includes('your_spotify') &&
    !clientSecret.includes('your_spotify') &&
    !refreshToken.includes('your_spotify');

  async function getAccessToken(): Promise<string | null> {
    if (hasRefreshFlow) {
      const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
      const res = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
          Authorization: `Basic ${basic}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          grant_type: 'refresh_token',
          refresh_token: refreshToken,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { access_token?: string };
        if (data.access_token) return data.access_token;
      }
    }
    return directAccessToken || null;
  }

  return {
    name: 'spotify-api-middleware',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const urlObj = new URL(req.url || '/', 'http://127.0.0.1:3000');
        const pathname = urlObj.pathname;

        const sendJson = (status: number, payload: unknown) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(payload));
        };

        // Helper OAuth login route to obtain SPOTIFY_REFRESH_TOKEN
        if (pathname === '/api/spotify/login') {
          if (!clientId || clientId.includes('your_spotify')) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET in .env first.');
            return;
          }
          const redirectUri = `http://${req.headers.host || '127.0.0.1:3000'}/callback`;
          const scopes = [
            'user-read-currently-playing',
            'user-read-recently-played',
            'user-top-read',
          ].join(' ');
          const authUrl =
            'https://accounts.spotify.com/authorize?' +
            new URLSearchParams({
              response_type: 'code',
              client_id: clientId,
              scope: scopes,
              redirect_uri: redirectUri,
            }).toString();
          res.statusCode = 302;
          res.setHeader('Location', authUrl);
          res.end();
          return;
        }

        // OAuth callback route to display the refresh token
        if (pathname === '/callback') {
          const code = urlObj.searchParams.get('code');
          if (!code) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'text/plain');
            res.end('Missing authorization code from Spotify.');
            return;
          }
          try {
            const redirectUri = `http://${req.headers.host || '127.0.0.1:3000'}/callback`;
            const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
            const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
              method: 'POST',
              headers: {
                Authorization: `Basic ${basic}`,
                'Content-Type': 'application/x-www-form-urlencoded',
              },
              body: new URLSearchParams({
                grant_type: 'authorization_code',
                code,
                redirect_uri: redirectUri,
              }),
            });
            const tokenData = (await tokenRes.json()) as {
              refresh_token?: string;
              error?: string;
              error_description?: string;
            };
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            if (tokenData.refresh_token) {
              res.end(`
                <div style="font-family:sans-serif;max-width:680px;margin:40px auto;padding:24px;border:2px solid #0F1D3A;border-radius:12px;">
                  <h2>Spotify Refresh Token Ready!</h2>
                  <p>Salin baris berikut ke file <code>.env</code> Anda, lalu restart <code>npm run dev</code>:</p>
                  <pre style="background:#0F1D3A;color:#F2C94C;padding:16px;border-radius:8px;overflow:auto;">SPOTIFY_REFRESH_TOKEN="${tokenData.refresh_token}"</pre>
                </div>
              `);
            } else {
              res.end(`<pre>${JSON.stringify(tokenData, null, 2)}</pre>`);
            }
          } catch (err) {
            res.statusCode = 500;
            res.end(String(err));
          }
          return;
        }

        if (pathname === '/api/spotify/now-playing') {
          try {
            const token = await getAccessToken();
            if (!token) return sendJson(200, { isPlaying: false, item: null, live: false });

            const npRes = await fetch(
              'https://api.spotify.com/v1/me/player/currently-playing',
              { headers: { Authorization: `Bearer ${token}` } },
            );

            if (npRes.status === 200) {
              const np = (await npRes.json()) as {
                is_playing?: boolean;
                item?: {
                  id: string;
                  name: string;
                  artists: { name: string }[];
                  album: { name: string; images: { url: string }[] };
                  duration_ms: number;
                  preview_url?: string | null;
                  external_urls: { spotify: string };
                };
              };
              if (np.item) {
                return sendJson(200, {
                  isPlaying: Boolean(np.is_playing),
                  live: true,
                  item: {
                    id: np.item.id,
                    title: np.item.name,
                    artist: np.item.artists.map((a) => a.name).join(', '),
                    album: np.item.album.name,
                    albumArt: np.item.album.images?.[0]?.url || '',
                    durationMs: np.item.duration_ms,
                    previewUrl: np.item.preview_url || undefined,
                    isPlaying: Boolean(np.is_playing),
                    spotifyUrl: np.item.external_urls.spotify,
                  },
                });
              }
            }

            // Fallback to most recently played track on Spotify
            const recentRes = await fetch(
              'https://api.spotify.com/v1/me/player/recently-played?limit=1',
              { headers: { Authorization: `Bearer ${token}` } },
            );
            if (recentRes.ok) {
              const recent = (await recentRes.json()) as {
                items?: Array<{
                  track: {
                    id: string;
                    name: string;
                    artists: { name: string }[];
                    album: { name: string; images: { url: string }[] };
                    duration_ms: number;
                    preview_url?: string | null;
                    external_urls: { spotify: string };
                  };
                }>;
              };
              const t = recent.items?.[0]?.track;
              if (t) {
                return sendJson(200, {
                  isPlaying: false,
                  live: true,
                  item: {
                    id: t.id,
                    title: t.name,
                    artist: t.artists.map((a) => a.name).join(', '),
                    album: t.album.name,
                    albumArt: t.album.images?.[0]?.url || '',
                    durationMs: t.duration_ms,
                    previewUrl: t.preview_url || undefined,
                    isPlaying: false,
                    spotifyUrl: t.external_urls.spotify,
                  },
                });
              }
            }

            return sendJson(200, { isPlaying: false, item: null, live: true });
          } catch {
            return sendJson(200, { isPlaying: false, item: null, live: false });
          }
        }

        if (pathname === '/api/spotify/top-tracks') {
          try {
            const token = await getAccessToken();
            if (!token) return sendJson(200, { tracks: [], live: false });

            const trRes = await fetch(
              'https://api.spotify.com/v1/me/top/tracks?limit=5&time_range=long_term',
              { headers: { Authorization: `Bearer ${token}` } },
            );
            if (!trRes.ok) return sendJson(200, { tracks: [], live: false });

            const data = (await trRes.json()) as {
              items?: Array<{
                id: string;
                name: string;
                artists: { name: string }[];
                album: { name: string; images: { url: string }[] };
                duration_ms: number;
                preview_url?: string | null;
                external_urls: { spotify: string };
              }>;
            };
            const tracks = (data.items || []).map((t) => ({
              id: t.id,
              title: t.name,
              artist: t.artists.map((a) => a.name).join(', '),
              album: t.album.name,
              albumArt: t.album.images?.[0]?.url || '',
              durationMs: t.duration_ms,
              previewUrl: t.preview_url || undefined,
              isPlaying: false,
              spotifyUrl: t.external_urls.spotify,
            }));
            return sendJson(200, { tracks, live: true });
          } catch {
            return sendJson(200, { tracks: [], live: false });
          }
        }

        if (pathname === '/api/spotify/top-artists') {
          try {
            const token = await getAccessToken();
            if (!token) return sendJson(200, { artists: [], live: false });

            const arRes = await fetch(
              'https://api.spotify.com/v1/me/top/artists?limit=4&time_range=long_term',
              { headers: { Authorization: `Bearer ${token}` } },
            );
            if (!arRes.ok) return sendJson(200, { artists: [], live: false });

            const data = (await arRes.json()) as {
              items?: Array<{
                name: string;
                genres: string[];
                images: { url: string }[];
                external_urls: { spotify: string };
              }>;
            };
            const artists = (data.items || []).map((a) => ({
              name: a.name,
              role: a.genres?.[0] || 'Artist',
              image: a.images?.[0]?.url || '',
              genres: (a.genres || []).slice(0, 3),
              spotifyUrl: a.external_urls.spotify,
            }));
            return sendJson(200, { artists, live: true });
          } catch {
            return sendJson(200, { artists: [], live: false });
          }
        }

        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss(), spotifyApiPlugin(env)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
