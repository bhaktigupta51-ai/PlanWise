CREATE TABLE users (
     id SERIAL PRIMARY KEY,
     username TEXT UNIQUE NOT NULL,
     password_hash TEXT NOT NULL
   );

   CREATE TABLE items (
     id SERIAL PRIMARY KEY,
     user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
     raw_text TEXT NOT NULL,
     type TEXT NOT NULL CHECK (type IN ('task', 'note', 'link')),
     deadline DATE,
     completed BOOLEAN NOT NULL DEFAULT FALSE,
     created_at TIMESTAMP NOT NULL DEFAULT NOW()
   );

   CREATE INDEX idx_items_user_active ON items (user_id, completed);