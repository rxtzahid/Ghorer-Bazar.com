const express = require('express');
const router = express.Router();

const products = [
  { id: 1, name: 'আলু', category: 'সবজি', price: 35, unit: 'কেজি', image: 'potato.png', stock: 100, rating: 4.5 },
  { id: 2, name: 'পেঁয়াজ', category: 'সবজি', price: 60, unit: 'কেজি', image: 'onion.png', stock: 80, rating: 4.3 },
  { id: 3, name: 'টমেটো', category: 'সবজি', price: 50, unit: 'কেজি', image: 'tomato.png', stock: 60, rating: 4.4 },
  { id: 4, name: 'ইলিশ মাছ', category: 'মাছ', price: 800, unit: 'কেজি', image: 'hilsa.png', stock: 20, rating: 4.8 },
  { id: 5, name: 'রুই মাছ', category: 'মাছ', price: 250, unit: 'কেজি', image: 'rohu.png', stock: 30, rating: 4.2 },
  { id: 6, name: 'মুরগি', category: 'মাংস', price: 180, unit: 'কেজি', image: 'chicken.png', stock: 40, rating: 4.6 },
  { id: 7, name: 'গরুর মাংস', category: 'মাংস', price: 700, unit: 'কেজি', image: 'beef.png', stock: 15, rating: 4.5 },
  { id: 8, name: 'মিনিকেট চাল', category: 'চাল', price: 65, unit: 'কেজি', image: 'rice.png', stock: 200, rating: 4.7 },
  { id: 9, name: 'সয়াবিন তেল', category: 'তেল', price: 150, unit: 'লিটার', image: 'oil.png', stock: 50, rating: 4.4 },
  { id: 10, name: 'দুধ', category: 'ডেইরি', price: 80, unit: 'লিটার', image: 'milk.png', stock: 70, rating: 4.5 },
  { id: 11, name: 'ডিম', category: 'ডেইরি', price: 12, unit: 'পিস', image: 'egg.png', stock: 500, rating: 4.6 },
  { id: 12, name: 'লাল মসুর ডাল', category: 'ডাল', price: 90, unit: 'কেজি', image: 'lentil.png', stock: 100, rating: 4.3 },
  { id: 13, name: 'কলা', category: 'ফল', price: 40, unit: 'ডজন', image: 'banana.png', stock: 80, rating: 4.4 },
  { id: 14, name: 'আম', category: 'ফল', price: 120, unit: 'কেজি', image: 'mango.png', stock: 40, rating: 4.9 },
  { id: 15, name: 'আদা', category: 'মশলা', price: 120, unit: 'কেজি', image: 'ginger.png', stock: 50, rating: 4.2 },
  { id: 16, name: 'রসুন', category: 'মশলা', price: 200, unit: 'কেজি', image: 'garlic.png', stock: 45, rating: 4.3 },
];

// Get all products
router.get('/all', (req, res) => {
  const { category, search, sort } = req.query;
  let result = [...products];

  if (category) result = result.filter(p => p.category === category);
  if (search) result = result.filter(p => p.name.includes(search));
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (sort === 'rating') result.sort((a, b) => b.rating - a.rating);

  res.json({ success: true, products: result });
});

// Get categories
router.get('/categories', (req, res) => {
  const cats = [...new Set(products.map(p => p.category))];
  res.json({ success: true, categories: cats });
});

// Get single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.json({ success: false, message: 'পণ্য পাওয়া যায়নি।' });
  res.json({ success: true, product });
});

module.exports = router;
