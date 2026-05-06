const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');

// In-memory user store (replace with DB in production)
const users = [];

// Register
router.post('/register', async (req, res) => {
  const { name, email, phone, password } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.json({ success: false, message: 'এই ইমেইল ইতিমধ্যে নিবন্ধিত।' });
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = { id: Date.now(), name, email, phone, password: hashed };
  users.push(user);

  req.session.user = { id: user.id, name: user.name, email: user.email };
  res.json({ success: true, message: 'নিবন্ধন সফল হয়েছে!' });
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.json({ success: false, message: 'ইমেইল বা পাসওয়ার্ড ভুল।' });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.json({ success: false, message: 'ইমেইল বা পাসওয়ার্ড ভুল।' });
  }

  req.session.user = { id: user.id, name: user.name, email: user.email };
  res.json({ success: true, message: 'লগইন সফল!' });
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// Get session user
router.get('/me', (req, res) => {
  if (req.session.user) {
    res.json({ success: true, user: req.session.user });
  } else {
    res.json({ success: false, user: null });
  }
});

module.exports = router;
