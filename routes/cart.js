const express = require('express');
const router = express.Router();

// Get cart
router.get('/', (req, res) => {
  const cart = req.session.cart || [];
  res.json({ success: true, cart });
});

// Add to cart
router.post('/add', (req, res) => {
  if (!req.session.cart) req.session.cart = [];
  const { id, name, price, unit, quantity } = req.body;

  const existing = req.session.cart.find(i => i.id === id);
  if (existing) {
    existing.quantity += quantity || 1;
  } else {
    req.session.cart.push({ id, name, price, unit, quantity: quantity || 1 });
  }

  res.json({ success: true, cart: req.session.cart, message: 'কার্টে যোগ হয়েছে!' });
});

// Update quantity
router.post('/update', (req, res) => {
  const { id, quantity } = req.body;
  if (!req.session.cart) return res.json({ success: false });

  const item = req.session.cart.find(i => i.id === id);
  if (item) {
    if (quantity <= 0) {
      req.session.cart = req.session.cart.filter(i => i.id !== id);
    } else {
      item.quantity = quantity;
    }
  }

  res.json({ success: true, cart: req.session.cart });
});

// Remove from cart
router.post('/remove', (req, res) => {
  const { id } = req.body;
  if (!req.session.cart) return res.json({ success: false });
  req.session.cart = req.session.cart.filter(i => i.id !== id);
  res.json({ success: true, cart: req.session.cart });
});

// Clear cart
router.post('/clear', (req, res) => {
  req.session.cart = [];
  res.json({ success: true });
});

module.exports = router;
