const express = require('express');
const path = require('node:path');
const catalog = require('../data/movies.json');

function createApp(movies = catalog) {
  const app = express();

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
  app.use(express.static(path.join(__dirname, '../public')));

  return app;
}

module.exports = createApp;
