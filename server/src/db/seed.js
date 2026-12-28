require('dotenv').config();
   const bcrypt = require('bcrypt');
   const pool = require('./pool');

   async function seed() {
     const username = process.env.SEED_USERNAME;
     const plainPassword = process.env.SEED_PASSWORD;

     const hash = await bcrypt.hash(plainPassword, 10);

     await pool.query(
       'INSERT INTO users (username, password_hash) VALUES ($1, $2)',
       [username, hash]
     );

     console.log(`Seeded user: ${username}`);
     await pool.end();
   }

   seed().catch((err) => {
     console.error('Seed failed:', err);
     process.exit(1);
   });