# 🍞 BakeMart – Smart Bakery Management System

A full-stack MERN bakery platform with shop, admin panel, order tracking, and analytics.

## Tech Stack
- **Frontend**: React 19 + Vite 5 + Tailwind CSS + Redux Toolkit + Framer Motion
- **Backend**: Node.js + Express + MongoDB Atlas + JWT
- **Images**: Cloudinary
- **Charts**: Recharts
- **PDF**: PDFKit | **QR Codes**: qrcode

## Features
- 🏪 Full e-commerce shop with 10 categories
- 🔐 JWT authentication (Admin / Manager / Employee / Customer)
- 🛒 Cart with quantity, coupon codes, delivery logic
- 📦 Order tracking (6 statuses) with invoice PDF download
- 📊 Admin dashboard with sales analytics & charts
- 🏷️ Product management (add/edit/delete + image upload)
- 👥 User management with role control
- 🎟️ Coupon system (% and fixed discounts)
- ⚠️ Low stock alerts
- 📱 QR code per product
- 🌙 Dark mode
- 📱 Fully responsive

## Setup

### 1. Backend
```bash
cd backend
# Edit .env with your MongoDB URI, Cloudinary, and email credentials
npm install
npm run dev
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## .env (backend)
```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/bakemart
JWT_SECRET=your_secret
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx
CLIENT_URL=http://localhost:5173
```

## Routes
| URL | Description |
|-----|-------------|
| `/` | Home page |
| `/products` | Shop with filters |
| `/products/:id` | Product detail + reviews |
| `/checkout` | Checkout |
| `/orders` | My orders |
| `/admin` | Admin dashboard |
| `/admin/products` | Product management |
| `/admin/orders` | Order management |
| `/admin/users` | User management |
| `/admin/categories` | Category management |
| `/admin/coupons` | Coupon management |
