const express = require('express');
const client = require('prom-client');
const { calculateStock } = require('./stock');

const app = express();
app.use(express.json());

// default node.js process metrics (cpu, memory, event loop etc)
const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};
  try {
    const remaining = calculateStock(quantity, sold);
    res.status(200).json({ quantity, sold, remaining });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

// bad json body should also give 400
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'invalid JSON body' });
  }
  next(err);
});

module.exports = app;
