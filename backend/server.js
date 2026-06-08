// ─────────────────────────────────────────────────────────────────
// server.js  —  Main Entry Point
//
// Starts the Express server.
// All route logic is in routes.js
// All database logic is in db.js
// ─────────────────────────────────────────────────────────────────

// Load environment variables from .env file first
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────

// CORS: Allow the frontend to call this backend
// In production on EC2, set FRONTEND_URL in .env to your frontend EC2 IP
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// ── Routes ────────────────────────────────────
app.use('/', routes);

// ── 404 Handler ───────────────────────────────
// Catches any request to a path that does not exist
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
  });
});

// ── Global Error Handler ──────────────────────
// Catches any unexpected errors thrown in routes
app.use((err, req, res, next) => {
  console.error('Unexpected error:', err.message);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message,
  });
});

// ── Start Server ──────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('─────────────────────────────────────────');
  console.log('  3-Tier App — Backend Server');
  console.log('─────────────────────────────────────────');
  console.log(`  Status  : Running`);
  console.log(`  Port    : ${PORT}`);
  console.log(`  CORS    : ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log('');
  console.log('  Endpoints:');
  console.log(`    GET  http://localhost:${PORT}/health`);
  console.log(`    POST http://localhost:${PORT}/api/data`);
  console.log(`    GET  http://localhost:${PORT}/api/data`);
  console.log('─────────────────────────────────────────');
  console.log('');
});
