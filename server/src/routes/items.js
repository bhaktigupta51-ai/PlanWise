const express = require('express');
const pool = require('../db/pool');
const tagItem = require('../ai/tagItem');

const router = express.Router();

router.post('/', async (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Text is required' });
  }
  if (text.length > 2000) {
    return res.status(400).json({ error: 'Text is too long' });
  }

  try {
    const { type, deadline } = tagItem(text.trim());

    const result = await pool.query(
      `INSERT INTO items (user_id, raw_text, type, deadline)
       VALUES ($1, $2, $3, $4)
       RETURNING id, raw_text, type, deadline, completed, created_at`,
      [req.session.userId, text.trim(), type, deadline]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Create item failed:', err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, raw_text, type, deadline, completed, created_at
       FROM items
       WHERE user_id = $1 AND completed = false
       ORDER BY created_at DESC`,
      [req.session.userId]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('List items failed:', err);
    res.status(500).json({ error: 'Failed to list items' });
  }
});

router.patch('/:id/complete', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  try {
    const result = await pool.query(
      `UPDATE items SET completed = true WHERE id = $1 AND user_id = $2`,
      [id, req.session.userId]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('Complete item failed:', err);
    res.status(500).json({ error: 'Failed to complete item' });
  }
});

router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid item id' });
  }

  try {
    const result = await pool.query(
      `DELETE FROM items WHERE id = $1 AND user_id = $2`,
      [id, req.session.userId]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('Delete item failed:', err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

module.exports = router;