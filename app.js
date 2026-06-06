// app.js — VulnPortal (INTENTIONALLY VULNERABLE - training only)
const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const crypto = require('crypto');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ FIX 1: remove hardcoded secret — read from environment
const API_SECRET = process.env.API_SECRET; // set outside code (Day 2: a vault)

// ✅ FIX 2: parameterized query (no SQL injection)
// ✅ FIX 4: escape output (no XSS)
const escape = s => String(s).replace(/[&<>"']/g, c =>
  ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

app.get('/search', (req, res) => {
  const q = req.query.q || '';
  db.all("SELECT name FROM users WHERE name = ?", [q], (err, rows) => {
    res.send("You searched for: " + escape(q) +
             "<br>Result: " + escape(JSON.stringify(rows || [])));
  });
});

// ✅ FIX 3: replace MD5 with bcrypt (npm install bcrypt)
// Use inside an async context, e.g. the seed step:
//   const hashed = await bcrypt.hash('admin123', 12);

app.listen(3000, () => console.log('VulnPortal on http://localhost:3000'));
