// ─────────────────────────────────────────────────────────────────
// routes.js  —  All API Routes
//
// Three endpoints:
//   GET  /health      → Health check
//   POST /api/data    → Save test data (called by "Save Test Data" button)
//   GET  /api/data    → Get all saved data
// ─────────────────────────────────────────────────────────────────

const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { saveItem, getAllItems, getStorageType } = require('./db');

const router = express.Router();

// ── GET /health ───────────────────────────────
// Called by the frontend "Check Backend" button.
// Returns a simple JSON message confirming the backend is alive.
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Shahzaib Mehmood your Backend is working perfectly',
    storage: getStorageType(),
    timestamp: new Date().toISOString(),
  });
});

// ── POST /api/data ────────────────────────────
// Called by the frontend "Save Test Data" button.
// Receives a JSON body and saves it to storage.
router.post('/api/data', async (req, res) => {
  try {
    const body = req.body;

    // Basic validation — body must not be empty
    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Request body is empty. Please send JSON data.',
      });
    }

    // Build the item to store
    // id and savedAt are added by the backend automatically
    const item = {
      id: uuidv4(),            // Unique ID for each record (also used as DynamoDB partition key)
      ...body,                  // Everything the frontend sent
      savedAt: new Date().toISOString(),
    };

    await saveItem(item);

    res.status(201).json({
      success: true,
      message: 'Test data saved successfully!',
      savedItem: item,
      storage: getStorageType(),
    });
  } catch (error) {
    console.error('Error saving data:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to save data. Check server logs.',
      error: error.message,
    });
  }
});

// ── GET /api/data ─────────────────────────────
// Returns all saved items.
// Useful for verifying that "Save Test Data" actually worked.
router.get('/api/data', async (req, res) => {
  try {
    const items = await getAllItems();

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
      storage: getStorageType(),
    });
  } catch (error) {
    console.error('Error fetching data:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve data. Check server logs.',
      error: error.message,
    });
  }
});

module.exports = router;
