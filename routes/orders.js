const express = require('express');
const router = express.Router();

const orders = [];

// Place order
router.post('/place', (req, res) => {
  const { name, phone, address, area, paymentMethod } = req.body;
  const cart = req.session.cart || [];

  if (cart.length === 0) {
    return res.json({ success: false, message: 'কার্ট খালি!' });
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = 60;

  const order = {
    id: 'GB' + Date.now(),
    customer: { name, phone, address, area },
    items: cart,
    total,
    delivery,
    grandTotal: total + delivery,
    paymentMethod,
    status: 'confirmed',
    statusHistory: [
      { status: 'confirmed', label: 'অর্ডার নিশ্চিত', time: new Date().toISOString() }
    ],
    placedAt: new Date().toISOString()
  };

  orders.push(order);
  req.session.cart = [];
  req.session.lastOrder = order.id;

  res.json({ success: true, orderId: order.id, message: 'অর্ডার সফলভাবে দেওয়া হয়েছে!' });
});

// Get order by ID
router.get('/track/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.json({ success: false, message: 'অর্ডার পাওয়া যায়নি।' });
  res.json({ success: true, order });
});

// Simulate status update (for demo)
router.post('/update-status/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.json({ success: false });

  const statuses = ['confirmed', 'processing', 'picked', 'on_the_way', 'delivered'];
  const currentIndex = statuses.indexOf(order.status);
  if (currentIndex < statuses.length - 1) {
    order.status = statuses[currentIndex + 1];
    const labels = {
      processing: 'প্যাকেজিং চলছে',
      picked: 'পণ্য সংগ্রহ করা হয়েছে',
      on_the_way: 'ডেলিভারি চলছে',
      delivered: 'ডেলিভারি সম্পন্ন'
    };
    order.statusHistory.push({
      status: order.status,
      label: labels[order.status],
      time: new Date().toISOString()
    });
  }

  res.json({ success: true, order });
});

// Get last order ID from session
router.get('/last', (req, res) => {
  res.json({ success: true, orderId: req.session.lastOrder || null });
});

module.exports = router;
