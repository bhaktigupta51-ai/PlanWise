PlanWise

A single-user web app that keeps tasks, notes and links in one place and shows what to focus on today.

Features
Quick add: type anything, and it is tagged as a task, note or link.
Deadline detection: picks up "today", "tomorrow" and weekday names.
Today's Focus: up to 3 items by nearest deadline, then the oldest undated items, up to 5 in total.
Complete or delete items.
Username and password login with hashed passwords.

Tagging and ranking currently use keyword and date rules in server/src/ai/. They do not call an AI model.

Tech stack
Layer	Tools
Frontend	React, Vite
Backend	Node.js, Express 5
Database	PostgreSQL (Neon)
Auth	express-session, bcrypt
Getting started

You need Node.js (a current LTS release), npm and a PostgreSQL database.

bash
git clone https://github.com/bhaktigupta51-ai/PlanWise.git
cd PlanWise/server
npm install

Create server/.env:

env
DATABASE_URL=your_postgresql_connection_string
SESSION_SECRET=a_long_random_string
PORT=4000

The database connection uses SSL, so your PostgreSQL server must support it.

Run server/src/db/schema.sql against your database.
Set your own username and password in server/src/db/seed.js. Do not commit them.
Create the user and start the server:
bash
node src/db/seed.js
npm run dev

In a second terminal, start the frontend:

bash
cd client
npm install
npm run dev

Open the URL that Vite prints, usually http://localhost:5173.

Project structure
client/   React frontend
server/   Express API, database scripts, tagging and focus logic
docs/     Design and setup notes
Documentation
Setup
API
Architecture
Database schema

Some documents describe the planned design, including AI features, and may differ from the current code.

License

MIT
