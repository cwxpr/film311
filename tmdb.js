export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') { res.status(200).end(); return; }

  const TMDB_KEY = process.env.TMDB_API_KEY;
  if (!TMDB_KEY) {
    return res.status(500).json({ error: 'TMDB_API_KEY env variable tanımlanmamış.' });
  }

  // /api/tmdb/trending/movie/week  →  path = ['trending','movie','week']
  const { path, ...rest } = req.query;
  const pathStr = Array.isArray(path) ? path.join('/') : (path || '');

  const params = new URLSearchParams(rest);
  params.set('api_key', TMDB_KEY);

  const tmdbUrl = `https://api.themoviedb.org/3/${pathStr}?${params.toString()}`;

  try {
    const tmdbRes = await fetch(tmdbUrl);
    const data = await tmdbRes.json();
    res.status(tmdbRes.status).json(data);
  } catch (err) {
    console.error('TMDB proxy error:', err);
    res.status(500).json({ error: 'TMDB isteği başarısız.' });
  }
}
