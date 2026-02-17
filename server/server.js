const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const path = require('path');
const db = require('./db');  // <- use our db.js

const app = express();
const PORT = 3000;

// Temporary user for demo (normally use DB)
const USER = {
  username: 'emily',
  password: 'password'
};

app.use(express.static(path.join(__dirname, '..'))); // one level up from /server
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  secret: 'supersecretkey',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true only if using HTTPS
}));



// Middleware to protect routes
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/login.html');
  }
  next();
}

// ✅ Register
app.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send('Username and password are required.');
  }

  // First check if username already exists
  db.get("SELECT * FROM users WHERE username = ?", [username], (err, row) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error.');
    }
    if (row) {
      return res.status(400).send('Username already taken.');
    }

    // Hash the password
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        console.error(err);
        return res.status(500).send('Error hashing password.');
      }

      // Insert new user
      db.run(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username, hashedPassword],
        (err) => {
          if (err) {
            console.error(err);
            return res.status(500).send('Error saving user.');
          }
          res.send('Registration successful! You can now log in.');
        }
      );
    });
  });
});


// ✅ LOGIN using DB + bcrypt
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  db.get("SELECT * FROM users WHERE username = ?", [username], (err, user) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).send('Internal server error');
    }

    if (!user) {
      return res.status(401).send('Invalid username or password');
    }

    // Compare hashed password
    bcrypt.compare(password, user.password, (err, result) => {
      if (err) {
        console.error('Bcrypt error:', err);
        return res.status(500).send('Internal server error');
      }

      if (!result) {
        return res.status(401).send('Invalid username or password');
      }

      // 🔐 Successful login
      req.session.user = username;

      // ✅ Admin vs regular user redirect
      if (username === 'emily') {
        return res.redirect('/admin');
      } else {
        return res.redirect('/index'); // Or whatever route your users should see
      }
    });
  });
});


// ✅ LOGOUT
app.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ success: false, message: 'Logout failed' });
    res.json({ success: true });
  });
});

// ✅ ADMIN ROUTE
app.get('/admin', requireLogin, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'admin.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});