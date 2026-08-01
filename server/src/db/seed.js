require('dotenv').config();
console.log('DATABASE_URL is:', JSON.stringify(process.env.DATABASE_URL));
   const bcrypt = require('bcrypt');
   const pool = require('./pool');

   async function seed() {
     const username = 'Bhakti'; // change this if you'd like a different login username
     const plainPassword = 'Poonam@123'; // change this to your real chosen password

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