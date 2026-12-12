const express = require('express');
const path = require('node:path');

const app = express();

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.use(express.static(path.join(__dirname, '../public')));

module.exports = app;