# 🛒 ঘরের বাজার - Online Grocery Website

বাংলাদেশের অনলাইন গ্রোসারি ওয়েবসাইট। HTML + CSS + JS (Frontend) এবং Node.js + Express (Backend) দিয়ে তৈরি।

---

## 📁 প্রজেক্ট স্ট্রাকচার

```
ghorer-bazar/
├── server.js              # মেইন সার্ভার
├── package.json           # Dependencies
├── routes/
│   ├── auth.js            # লগইন / রেজিস্ট্রেশন
│   ├── products.js        # পণ্য API
│   ├── cart.js            # কার্ট API
│   └── orders.js          # অর্ডার API
├── views/
│   ├── index.html         # হোম পেজ
│   ├── products.html      # পণ্য পেজ
│   ├── cart.html          # কার্ট পেজ
│   ├── checkout.html      # চেকআউট পেজ
│   ├── order-confirmation.html  # অর্ডার নিশ্চিতকরণ
│   ├── order-tracking.html      # অর্ডার ট্র্যাকিং
│   ├── login.html         # লগইন পেজ
│   └── register.html      # নিবন্ধন পেজ
└── public/
    ├── css/style.css      # সকল স্টাইল
    └── js/main.js         # সাধারণ JavaScript
```

---

## 🚀 কীভাবে চালাবেন

### ১. Dependencies ইন্সটল করুন
```bash
npm install
```

### ২. সার্ভার চালু করুন
```bash
# Production
npm start

# Development (auto-reload)
npm run dev
```

### ৩. ব্রাউজারে খুলুন
```
http://localhost:3000
```

---

## ✨ Features

| পেজ | বিবরণ |
|-----|--------|
| 🏠 Home | Hero banner, ক্যাটাগরি, জনপ্রিয় পণ্য, অফার |
| 🏪 Products | ফিল্টার, সার্চ, সর্টিং, সব পণ্য |
| 🛒 Cart | পণ্য যোগ/বাদ, কুপন, অর্ডার সারসংক্ষেপ |
| 💳 Checkout | ডেলিভারি তথ্য, পেমেন্ট পদ্ধতি |
| ✅ Confirmation | অর্ডার নিশ্চিতকরণ, ইনভয়েস |
| 📍 Tracking | লাইভ স্ট্যাটাস, টাইমলাইন |
| 👤 Login/Register | Session-based Authentication |

---

## 🛠️ API Endpoints

### Auth
- `POST /auth/register` - নিবন্ধন
- `POST /auth/login` - লগইন
- `GET /auth/logout` - লগআউট
- `GET /auth/me` - বর্তমান ব্যবহারকারী

### Products
- `GET /products/all` - সব পণ্য (query: category, search, sort)
- `GET /products/categories` - সব ক্যাটাগরি
- `GET /products/:id` - নির্দিষ্ট পণ্য

### Cart
- `GET /cart/` - কার্ট দেখুন
- `POST /cart/add` - পণ্য যোগ করুন
- `POST /cart/update` - পরিমাণ পরিবর্তন
- `POST /cart/remove` - পণ্য সরান
- `POST /cart/clear` - কার্ট খালি

### Orders
- `POST /orders/place` - অর্ডার দিন
- `GET /orders/track/:id` - অর্ডার ট্র্যাক
- `POST /orders/update-status/:id` - স্ট্যাটাস আপডেট (ডেমো)

---

## 🎨 টেস্ট কুপন কোড
- **NEWUSER50** → ৫০ টাকা ছাড়

---

## 🔧 Production-এর জন্য পরিবর্তন করুন

1. **Database**: In-memory store → MongoDB / MySQL
2. **Auth**: Session → JWT Token
3. **Payment**: বিকাশ / নগদ API সংযুক্ত করুন
4. **Images**: Emoji → আসল ছবি
5. **Environment**: `.env` ফাইলে secrets রাখুন

---

## 📞 সাপোর্ট
Made with ❤️ in Bangladesh
