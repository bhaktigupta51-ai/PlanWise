require('dotenv').config();
   const express = require('express');
   const cors = require('cors');
   const pool = require('./db/pool');

   const app = express();
   app.use(cors({ origin: true, credentials: true }));
   app.use(express.json());

   app.get('/api/health', async (req, res) => {
     try {
       await pool.query('SELECT 1');
       res.json({ status: 'ok', db: true });
     } catch (err) {
       console.error('Health check failed:', err);
       res.status(500).json({ status: 'error', db: false });
     }
   });

   const PORT = process.env.PORT || 4000;
   app.listen(PORT, () => {
     console.log(`Server running on http://localhost:${PORT}`);
   });