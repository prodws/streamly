const express = require('express');
const path = require('node:path');
const catalog = require('../data/movies.json');
const { registerSearchRoutes } = require('./search');

const pageSize = 20;
const rankingFields = {
  popular: 'popularity',
  latest: 'release_date',
  'top-rated': 'vote_average',
  'most-voted': 'vote_count',
};

function compareDescending(field) {
  return (first, second) => {
    const firstValue = first[field];
    const secondValue = second[field];
    const firstIsMissing = firstValue == null || firstValue === '';
    const secondIsMissing = secondValue == null || secondValue === '';

    if (firstIsMissing && secondIsMissing) return 0;
    if (firstIsMissing) return 1;
    if (secondIsMissing) return -1;

    if (firstValue < secondValue) return 1;
    if (firstValue > secondValue) return -1;
    return 0;
  };
}

function createApp(movies = catalog) {
  const app = express();

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  app.get('/api/movies', (req, res) => {
    const page = Number(req.query.page ?? 1);
    if (!Number.isSafeInteger(page) || page < 1) {
      return res.status(400).json({ error: 'Page must be a positive integer.' });
    }

    const start = (page - 1) * pageSize;
    const items = movies.slice(start, start + pageSize);
    res.json({ items, page, pageSize, total: movies.length });
  });

  registerSearchRoutes(app, movies);
  app.get('/api/movies/:id', (req, res) => {
    const movie = movies.find(m => m.id == req.params.id);
    if (!movie) {
      return res.status(404).json({ error: 'Movie not found.' });
    }
    res.json(movie);
  });

  app.get('/api/rankings', (req, res) => {
    const ranking = req.query.ranking ?? 'popular';
    const field = rankingFields[ranking];
    if (!field) {
      return res.status(400).json({ error: 'Unknown ranking.' });
    }

    const page = Number(req.query.page ?? 1);
    if (!Number.isSafeInteger(page) || page < 1) {
      return res.status(400).json({ error: 'Page must be a positive integer.' });
    }

    const rankedMovies = [...movies].sort(compareDescending(field));
    const start = (page - 1) * pageSize;
    const items = rankedMovies.slice(start, start + pageSize);
    res.json({ items, ranking, page, pageSize, total: movies.length });
  });

  app.use(express.static(path.join(__dirname, '../public')));

  return app;
}

module.exports = createApp;
