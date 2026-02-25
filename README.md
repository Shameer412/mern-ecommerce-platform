<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f0f0f,100:1a1a2e&height=200&section=header&text=LuxeCart&fontSize=80&fontColor=ffffff&fontAlignY=38&desc=Full-Stack%20E-Commerce%20Platform&descAlignY=60&descColor=aaaaaa" />

<br/>

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express_5-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](http://makeapullrequest.com)
![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-success?style=flat-square)

<br/>

> **A premium, production-ready e-commerce platform** built for performance, scalability, and a stunning user experience. Featuring a complete shopping flow, a powerful admin dashboard, JWT authentication, and buttery-smooth GSAP animations.

<br/>



</div>

---

## 📸 Preview

![LuxeCart Preview](./src/assets/readme.png)

---

## 🧑‍💼 Admin Dashboard

A fully-featured, data-rich admin panel built for complete store management — from live revenue tracking to order fulfillment.

![Admin Dashboard](./src/assets/dashboard.png)

### 📊 Dashboard Overview

The main dashboard provides a **real-time birds-eye view** of the entire store at a glance:

| Widget | Description |
|---|---|
| 💰 **Total Revenue** | Live revenue KPI card with percentage change indicator |
| 🛍️ **Total Orders** | Order count with trend arrow (up/down) |
| 👥 **Active Customers** | Registered customer count with growth rate |
| 📦 **Products Sold** | Units sold with positive/negative change badge |
| 📈 **Revenue Analytics Chart** | Area chart showing revenue trends over time (7 days / 30 days / yearly) |
| 🍩 **Top Categories Pie Chart** | Donut chart breaking down sales by product category with legend |
| 🧾 **Recent Orders Table** | Last 5 orders showing Order ID, Customer, Date, Amount, Status badge & Edit action |

### 🎛️ Admin Panel Pages

| Page | Route | Features |
|---|---|---|
| **Dashboard** | `/admin` | KPI cards, Revenue chart, Category pie, Recent orders |
| **Products** | `/admin/products` | List, search, delete products |
| **Add/Edit Product** | `/admin/products/new` | Full product form with image upload, variants (size/color), pricing, flags |
| **Orders** | `/admin/orders` | View all orders, update payment & delivery status |
| **Customers** | `/admin/customers` | All registered users list |
| **Analytics** | `/admin/analytics` | Advanced sales analytics & charts |
| **Marketing** | `/admin/marketing` | Campaigns & promotions management |

### 🔒 Access Control
Admin panel is fully protected — only users with `isAdmin: true` in the database can access it. All admin API routes are guarded by the `admin` middleware on the backend.

---

## ✨ What Makes This Different?

This isn't a basic tutorial CRUD app. This is a **real-world, production-grade** e-commerce platform built with modern engineering standards:

- 🎯 **Performance First** — Vite 7 build, lazy loading, optimized bundle
- 🎨 **Premium UI/UX** — Smooth scroll with Lenis, GSAP animations, Framer Motion transitions
- 🔐 **Secure** — JWT auth, bcrypt password hashing, route protection, admin guards
- 📱 **Fully Responsive** — Works beautifully on all screen sizes
- 🧩 **Scalable Architecture** — Clean separation of concerns, context API, modular components
- 🛠️ **Developer Experience** — Hot reload, ESLint, organized codebase

---

## 🖥️ Tech Stack

<table>
<tr>
<td valign="top" width="50%">

### Frontend
- ⚛️ **React 19** — Latest React with concurrent features
- ⚡ **Vite 7** — Blazing fast dev server & build
- 🎨 **Tailwind CSS v4** — Utility-first styling
- 🌊 **Lenis + GSAP** — Silky smooth scroll & animations
- 🎭 **Framer Motion** — Declarative animations
- 🧭 **React Router v7** — Client-side routing
- 📡 **Axios** — HTTP client with interceptors
- 📊 **Recharts** — Admin analytics charts
- 🔔 **Sonner** — Beautiful toast notifications
- 🃏 **Swiper** — Touch-friendly carousels

</td>
<td valign="top" width="50%">

### Backend
- 🟢 **Node.js + Express 5** — REST API
- 🍃 **MongoDB + Mongoose** — NoSQL database & ODM
- 🔑 **JWT** — Stateless authentication
- 🔒 **bcryptjs** — Secure password hashing
- 📁 **Multer** — File/image upload handling
- 🔄 **Nodemon** — Auto-restart in development
- 🌐 **CORS** — Cross-origin resource sharing
- 🛡️ **express-async-handler** — Clean async error handling

</td>
</tr>
</table>

---

## 🗺️ Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                   CLIENT (React + Vite)              │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Context  │  │  Pages   │  │    Components     │  │
│  │  (State) │→ │ (Routes) │→ │  (UI / Sections)  │  │
│  └──────────┘  └──────────┘  └───────────────────┘  │
│                      │ Axios (HTTP)                  │
└──────────────────────┼──────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────┐
│                EXPRESS REST API (Node.js)            │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Routes  │→ │Controllers│→│   Middleware/Auth  │  │
│  └──────────┘  └──────────┘  └───────────────────┘  │
│                      │ Mongoose ODM                  │
└──────────────────────┼──────────────────────────────┘
                       ↓
              ┌─────────────────┐
              │    MONGODB      │
              │ (Users/Products │
              │    /Orders)     │
              └─────────────────┘
```

---

## 🚀 Features

### 🛍️ Customer Experience
| Feature | Description |
|---|---|
| **Home Page** | Hero banner, trending products, collections showcase |
| **Product Catalog** | Filter by category, subcategory, brand, price range |
| **Product Detail** | Image gallery, size/color variants, reviews, ratings |
| **Smart Search** | Instant product filtering and search |
| **Shopping Cart** | Persistent cart, quantity management, price summary |
| **Wishlist** | Save products for later |
| **Checkout** | Multi-step checkout with address & payment method |
| **New Arrivals** | Dedicated page for latest products |
| **Best Sellers** | Top-performing products |
| **Sale Page** | Discounted items with visual badges |
| **Lookbook** | Editorial-style product storytelling |
| **User Auth** | Register, login, profile management |

### 🧑‍💼 Admin Panel
| Feature | Description |
|---|---|
| **Dashboard** | Revenue, orders, products, customers overview |
| **Product Management** | Full CRUD — create, edit, delete products |
| **Image Upload** | Multi-image product gallery upload |
| **Order Management** | View orders, update payment & delivery status |
| **Customer Management** | View and manage all registered customers |
| **Analytics** | Charts: sales trends, revenue, category breakdown |
| **Marketing** | Marketing tools and campaigns section |

---

## 📁 Project Structure

```
ecommerce/
├── 📂 backend/
│   ├── 📂 config/          # Database connection
│   ├── 📂 controllers/     # Business logic (User, Product, Order)
│   ├── 📂 data/            # Seed data for dev
│   ├── 📂 middleware/      # JWT protect + admin guard
│   ├── 📂 models/          # Mongoose schemas (User, Product, Order)
│   ├── 📂 routes/          # Express route handlers
│   ├── 📂 uploads/         # Product image storage
│   ├── 📂 utils/           # Helper utilities
│   ├── 📄 server.js        # App entry point
│   ├── 📄 seeder.js        # DB seed/destroy script
│   └── 📄 .env             # Environment variables
│
├── 📂 src/
│   ├── 📂 api/             # Axios instance & interceptors
│   ├── 📂 components/      # Reusable UI components (12 sections)
│   ├── 📂 context/         # Cart, Wishlist, Shop, Admin state
│   ├── 📂 pages/           # Route-level pages (15 public + 8 admin)
│   ├── 📄 App.jsx          # Router & provider composition
│   └── 📄 index.css        # Global styles & design tokens
│
├── 📄 index.html
├── 📄 vite.config.js
└── 📄 tailwind.config.js
```

---

## 🔌 API Reference

### 👤 Users — `/api/users`

```http
POST   /api/users            # Register
POST   /api/users/login      # Login → returns JWT
GET    /api/users/profile    # Get profile [AUTH]
```

### 📦 Products — `/api/products`

```http
GET    /api/products         # Get all products (filters supported)
GET    /api/products/:id     # Get single product
POST   /api/products         # Create product [ADMIN]
PUT    /api/products/:id     # Update product [ADMIN]
DELETE /api/products/:id     # Delete product [ADMIN]
```

### 🧾 Orders — `/api/orders`

```http
POST   /api/orders               # Place order
GET    /api/orders               # Get all orders [ADMIN]
GET    /api/orders/myorders      # My orders [AUTH]
GET    /api/orders/:id           # Order detail [AUTH]
PUT    /api/orders/:id/pay       # Mark paid [AUTH]
PUT    /api/orders/:id/deliver   # Mark delivered [ADMIN]
```

### 🖼️ Upload — `/api/upload`

```http
POST   /api/upload     # Upload product images [ADMIN]
```

---

## 🗄️ Data Models

<details>
<summary><strong>📦 Product Schema</strong></summary>

```js
{
  name, slug,                         // Identification
  image, images[],                    // Media
  brand, category, subcategory,       // Taxonomy
  description, features[],            // Content
  price, originalPrice, discount,     // Pricing
  countInStock, sold,                 // Inventory
  sizes[], colors[{ name, hex }],     // Variants
  rating, numReviews, reviews[],      // Reviews
  trending, newArrival, bestSeller,   // Flags
  timestamps
}
```
</details>

<details>
<summary><strong>🧾 Order Schema</strong></summary>

```js
{
  user,                               // Ref → User
  orderItems[{ name, qty, image, price, product, size, color }],
  shippingAddress: { address, city, postalCode, country },
  paymentMethod, paymentResult,
  itemsPrice, taxPrice, shippingPrice, totalPrice,
  isPaid, paidAt, isDelivered, deliveredAt,
  status,                             // Pending | Paid | Delivered
  timestamps
}
```
</details>

<details>
<summary><strong>👤 User Schema</strong></summary>

```js
{
  name, email,
  password,           // bcrypt hashed
  isAdmin,            // false (user) | true (admin)
  timestamps
}
```
</details>

---

## ⚡ Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **npm** ≥ 9

### 1. Clone

```bash
git clone https://github.com/yourusername/ecommerce.git
cd ecommerce
```

### 2. Configure Environment

Create `backend/.env`:

```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=your_super_secret_key_here
```

### 3. Install Dependencies

```bash
# Install frontend deps
npm install

# Install backend deps
cd backend && npm install
```

### 4. Seed Database (Optional)

```bash
cd backend
npm run data:import    # 🌱 Populate with sample data
npm run data:destroy   # 🗑️  Clear all data
```

### 5. Run

Open **two terminals**:

```bash
# Terminal 1 — Backend
cd backend
npm run server        # → http://localhost:4000

# Terminal 2 — Frontend
npm run dev           # → http://localhost:5173
```

---

## 🔐 Authentication Flow

```
User registers/logs in
        ↓
Backend validates → generates JWT
        ↓
Frontend stores JWT (localStorage)
        ↓
Axios attaches JWT as "Authorization: Bearer <token>"
        ↓
Backend middleware (protect) verifies token on each protected request
        ↓
Admin middleware checks isAdmin flag for admin-only routes
```

---

## 🌐 Frontend Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/new-arrivals` | New Arrivals | Public |
| `/collections` | Collections | Public |
| `/best-sellers` | Best Sellers | Public |
| `/sale` | Sale | Public |
| `/product/:id` | Product Detail | Public |
| `/shop/:category` | Category Page | Public |
| `/shop/:category/:subcategory` | Subcategory Page | Public |
| `/cart` | Cart | Public |
| `/wishlist` | Wishlist | Public |
| `/checkout` | Checkout | Public |
| `/account` | Login / Register | Public |
| `/about` | About | Public |
| `/contact` | Contact | Public |
| `/lookbook` | Lookbook | Public |
| `/faqs` | FAQ | Public |
| `/admin` | Admin Dashboard | 🔒 Admin |
| `/admin/products` | Manage Products | 🔒 Admin |
| `/admin/orders` | Manage Orders | 🔒 Admin |
| `/admin/customers` | Manage Customers | 🔒 Admin |
| `/admin/analytics` | Analytics | 🔒 Admin |

---

## 📜 Scripts Reference

| Command | Directory | Description |
|---|---|---|
| `npm run dev` | root | Start frontend dev server |
| `npm run build` | root | Production build |
| `npm run preview` | root | Preview production build |
| `npm run lint` | root | Run ESLint |
| `npm run server` | backend | Start API with nodemon |
| `npm start` | backend | Start API (production) |
| `npm run data:import` | backend | Seed sample data |
| `npm run data:destroy` | backend | Clear all data |

---

## 🗺️ Roadmap

- [ ] 💳 Stripe / PayPal payment integration
- [ ] 📧 Order confirmation emails (Nodemailer)
- [ ] 🔍 Full-text product search
- [ ] ⭐ Product review & rating system (frontend-complete flow)
- [ ] 🛡️ Rate limiting & helmet security headers
- [ ] 🐳 Docker containerization
- [ ] ☁️ AWS S3 for image storage
- [ ] 📊 Advanced analytics with real-time data

---

## 🤝 Contributing

Contributions are welcome and greatly appreciated!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Please follow the [Conventional Commits](https://www.conventionalcommits.org/) specification for commit messages.

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.

---

<div align="center">

**[⬆ Back to Top](#)**

<br/>

Made with ❤️ and a lot of ☕

*If this project helped you, consider giving it a ⭐ — it means the world!*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:1a1a2e,100:0f0f0f&height=100&section=footer" />

</div>
