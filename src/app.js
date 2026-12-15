const express = require('express');
const path = require('node:path');
const catalog = require('../data/movies.json');
const { registerSearchRoutes } = require('./search');

const pageSize = 20;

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

  app.use(express.static(path.join(__dirname, '../public')));

  return app;
}

module.exports = createApp;
