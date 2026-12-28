process.on('unhandledRejection', (reason) => console.error('UNHANDLED REJECTION:', reason));
process.on('uncaughtException', (err) => console.error('UNCAUGHT EXCEPTION:', err));

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const pool = require('./db/pool');
const authRouter = require('./routes/auth');
const itemsRouter = require('./routes/items');
const focusRouter = require('./routes/focus');
const requireAuth = require('./middleware/requireAuth');

const app = express();
const isProd = process.env.NODE_ENV === 'production';

app.use(cors({ origin: true, credentials: true }));
app.set('trust proxy', 1);
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { secure: isProd, sameSite: 'lax' },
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

if (isProd) {
  const clientDist = path.resolve(__dirname, '..', '..', 'client', 'dist');
  console.log('Looking for frontend files at:', clientDist);
  console.log('That folder exists:', fs.existsSync(clientDist));
  if (fs.existsSync(clientDist)) {
    console.log('Files inside it:', fs.readdirSync(clientDist));
  }

  app.use(express.static(clientDist));
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});