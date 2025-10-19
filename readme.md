# 🌸 Florique — Flower Shop Management System

Florique is a flower shop management system built with **Express.js**, **PostgreSQL**, **Prisma/Sequelize**, **EJS**, and **Bootstrap**.  
It allows admins to manage products and orders efficiently through a simple dashboard.

---

## 🚀 Features

- 🛒 Product Management (Add, Edit, Delete)
- 📦 Order Management (Mark as Sold / Cancel / Edit)
- 👤 Authentication System (Login / Logout)
- 💰 Dashboard with Stats (Total Products, Sold Count, Earnings)
- 🖼️ Image Upload Support
- 🌈 UI with Bootstrap
- 🔐 Security with middleware

---

## 🧩 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL + Sequelize ORM
- **Frontend:** EJS + Bootstrap 5
- **Session Management:** express-session
- **Password Hashing:** bcryptjs

---

## ⚙️ Installation

```bash
# 1. Clone repository
git clone https://github.com/sardorb7k/Florique-nodejs
cd Florique-nodejs

# 2. Install dependencies
npm install

# 3. Setup database & .env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=YOUR_DATABASE_NAME
DB_USER=postgres
DB_PASS=YOUR_DATABASE_PASSWORD

SESSION_SECRET=s2p2r_s2cr2t_t2xt_h2r2

ADMIN_REGISTER_KEY=supersecretadminkey123

# 4. Seed demo data
node config/seed.js

# 5. Run server
npm run dev
```
