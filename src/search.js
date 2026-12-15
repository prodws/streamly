const pageSize = 20;

const releaseYear = movie => (movie.release_date ?? '').slice(0, 4);
const genreNames = movie => (movie.genres ?? []).map(genre => genre.name);

function registerSearchRoutes(app, movies) {
  app.get('/api/search/options', (_req, res) => {
    const genres = [...new Set(movies.flatMap(genreNames))].sort();
    const years = [...new Set(movies.map(releaseYear).filter(Boolean))].sort().reverse();
    res.json({ genres, years });
  });

  app.get('/api/search', (req, res) => {
    const { title = '', genre = '', year = '' } = req.query;
    const page = Math.max(1, Number(req.query.page) || 1);

    const found = movies.filter(movie =>
      movie.title.toLowerCase().includes(title.trim().toLowerCase()) &&
      (!genre || genreNames(movie).includes(genre)) &&
      (!year || releaseYear(movie) === year));

    const items = found.slice((page - 1) * pageSize, page * pageSize);
    res.json({ items, page, pageSize, total: found.length });
  });
}

module.exports = { registerSearchRoutes };
