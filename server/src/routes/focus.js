const express = require('express');
const pool = require('../db/pool');
const getFocus = require('../ai/getFocus');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, raw_text, type, deadline, completed, created_at
       FROM items
       WHERE user_id = $1 AND completed = false
       ORDER BY created_at DESC`,
      [req.session.userId]
    );

    const focusData = getFocus(result.rows);
    res.json(focusData);
  } catch (err) {
    console.error('Get focus failed:', err);
    res.status(500).json({ error: 'Failed to compute focus' });
  }
});

module.exports = router;