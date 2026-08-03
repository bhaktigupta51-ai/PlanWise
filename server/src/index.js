process.on('unhandledRejection', (reason) => console.error('UNHANDLED REJECTION:', reason));
process.on('uncaughtException', (err) => console.error('UNCAUGHT EXCEPTION:', err));

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const pool = require('./db/pool');
const authRouter = require('./routes/auth');
const itemsRouter = require('./routes/items');
const focusRouter = require('./routes/focus');
const requireAuth = require('./middleware/requireAuth');

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, sameSite: 'lax' },
}));

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: true });
  } catch (err) {
    console.error('Health check failed:', err);
    res.status(500).json({ status: 'error', db: false });
  }
});

app.use('/api', authRouter);
app.use('/api/items', requireAuth, itemsRouter);
app.use('/api/focus', requireAuth, focusRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});