const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'users.db');
const db = new sqlite3.Database(dbPath);

// Create users table if it doesn't exist
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    )
  `);

  // 🔐 Insert a demo user if it doesn't exist (username: emily, password: password123)
  const bcrypt = require('bcrypt');
  const plainPassword = 'password123';

  bcrypt.hash(plainPassword, 10, (err, hash) => {
    if (err) throw err;
    db.get("SELECT * FROM users WHERE username = ?", ['emily'], (err, row) => {
      if (!row) {
        db.run("INSERT INTO users (username, password) VALUES (?, ?)", ['emily', hash]);
      }
    });
  });
});

module.exports = db;
