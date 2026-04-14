# Voguè — Fashion E-Commerce Platform

A full-stack fashion e-commerce application with user authentication, product browsing, cart management, order processing, and a complete admin dashboard.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite 8, Tailwind CSS 4, React Router 7, Axios |
| **Backend** | Node.js, Express 4, MongoDB (Mongoose 8) |
| **Auth** | JWT (JSON Web Tokens), bcryptjs |
| **Security** | Helmet, express-rate-limit, CORS |
| **Database** | MongoDB Atlas (cloud) |

---

## 📁 Project Structure

```
MINI-PROJECT/
├── backend/                  # Express API server
│   ├── config/
│   │   └── db.js            # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, Login, Profile
│   │   ├── productController.js  # Product CRUD
│   │   ├── orderController.js    # Order management
│   │   └── adminController.js    # Admin dashboard APIs
│   ├── middleware/
│   │   └── auth.js          # JWT auth & admin middleware
│   ├── models/
│   │   ├── User.js          # User schema (name, email, password, role)
│   │   ├── Product.js       # Product schema (name, price, category, etc.)
│   │   └── Order.js         # Order schema (items, status, total)
│   ├── routes/
│   │   ├── authRoutes.js    # /api/auth/*
│   │   ├── productRoutes.js # /api/products/*
│   │   ├── orderRoutes.js   # /api/orders/*
│   │   └── adminRoutes.js   # /api/admin/*
│   ├── utils/
│   │   └── generateToken.js # JWT token generator
│   ├── seedAdmin.js         # Script to create admin user
│   ├── server.js            # App entry point
│   ├── .env                 # Environment variables
│   └── package.json
│
├── FRONTEND/                 # React SPA
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx        # Navigation with auth-aware links
│   │   │   ├── Footer.jsx        # Site footer
│   │   │   ├── ProductCard.jsx   # Product display card
│   │   │   ├── CategoryCard.jsx  # Category display card
│   │   │   ├── Loader.jsx        # Loading spinner
│   │   │   └── ProtectedRoute.jsx # Route guard (auth + admin)
│   │   ├── context/
│   │   │   ├── AuthContext.jsx   # Auth state (login, register, logout)
│   │   │   └── CartContext.jsx   # Cart state (add, remove, persist)
│   │   ├── pages/
│   │   │   ├── Home.jsx          # Landing page with hero & featured
│   │   │   ├── Products.jsx      # Product listing with filters
│   │   │   ├── ProductDetails.jsx # Single product view
│   │   │   ├── Cart.jsx          # Shopping cart & checkout
│   │   │   ├── Login.jsx         # Login & Register form
│   │   │   ├── Profile.jsx       # User profile & order history
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx      # Admin overview & stats
│   │   │       ├── ManageProducts.jsx # Add/Edit/Delete products
│   │   │       └── ManageOrders.jsx   # View & update order statuses
│   │   ├── services/
│   │   │   └── api.js           # Centralized API functions
│   │   ├── App.jsx              # Router & providers
│   │   ├── main.jsx             # React entry point
│   │   └── index.css            # Tailwind + custom styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── mongodb-atlas.txt         # MongoDB connection string
└── README.md                 # This file
```

---

## ⚙️ Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
JWT_SECRET=fashion_ecommerce_super_secret_jwt_key_2024
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

> MongoDB connection string is read from `mongodb-atlas.txt` in the project root.

---

## 🚀 Setup & Installation

### Prerequisites
- **Node.js** v18+ installed
- **npm** v9+ installed
- Internet connection (for MongoDB Atlas)

### Step 1: Clone / Open the project
```bash
cd MINI-PROJECT
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd FRONTEND
npm install
```

### Step 4: Seed Admin User
Create the default admin account for testing:
```bash
cd backend
node seedAdmin.js
```
This creates an admin user with:
- 📧 **Email:** `admin@example.com`
- 🔑 **Password:** `admin123`

### Step 5: Start Backend Server
```bash
cd backend
npm run dev
```
Backend runs at: **http://localhost:5000**

### Step 6: Start Frontend Server
```bash
cd FRONTEND
npm run dev
```
Frontend runs at: **http://localhost:5173**

---

## 🔐 Authentication & Authorization

### Roles
| Role | Access |
|------|--------|
| **User** | Browse products, add to cart, place orders, view own orders |
| **Admin** | All user privileges + manage products, view all orders, view all users |

### Login Credentials (for testing)

| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@example.com` | `admin123` |
| **User** | Register a new account via the Sign Up form |

### How Auth Works
1. User registers/logs in → server returns a **JWT token**
2. Token is stored in `localStorage` and attached to all API requests via Axios interceptor
3. Backend middleware verifies the token and checks user role
4. Frontend route guards prevent unauthorized access to protected pages

---

## 📋 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login & get token |
| GET | `/api/auth/profile` | Private | Get user profile |
| PUT | `/api/auth/profile` | Private | Update user profile |

### Products (`/api/products`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/products` | Public | List products (filter, sort, paginate) |
| GET | `/api/products/:id` | Public | Get single product |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

### Orders (`/api/orders`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/orders` | Private | Place an order |
| GET | `/api/orders/my` | Private | Get logged-in user's orders |
| GET | `/api/orders/:id` | Private | Get order by ID |
| GET | `/api/orders` | Admin | Get all orders with stats |
| PUT | `/api/orders/:id` | Admin | Update order status |

### Admin (`/api/admin`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/admin/users` | Admin | List all users |
| GET | `/api/admin/stats` | Admin | Dashboard statistics |

### Health Check
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/health` | Public | Server health status |

---

## 🛒 Features

### User Features
- ✅ **Registration & Login** — Secure JWT-based authentication
- ✅ **Browse Products** — Filter by category, price range; sort by price/name
- ✅ **Product Details** — Image gallery, sizes, stock status, brand info
- ✅ **Shopping Cart** — Add/remove items, quantity management, persists in localStorage
- ✅ **Checkout** — Place orders with stock validation & price verification
- ✅ **Order History** — View all past orders with status tracking in Profile page
- ✅ **Responsive Design** — Works on desktop, tablet, and mobile

### Admin Features
- ✅ **Dashboard** — Overview stats (products, orders, users, revenue)
- ✅ **Product Management** — Add, edit, and delete products
- ✅ **Order Management** — View all orders, update status (pending → confirmed → shipped → delivered)
- ✅ **User Management** — View all registered users
- ✅ **Role-Based Access** — Admin pages protected on both frontend and backend

### Security
- ✅ **Helmet** — HTTP security headers
- ✅ **Rate Limiting** — Brute-force protection on auth endpoints (20 req/15min)
- ✅ **Password Hashing** — bcrypt with 12 salt rounds
- ✅ **JWT Expiry** — Tokens expire after 7 days
- ✅ **CORS** — Restricted to frontend origin
- ✅ **Input Validation** — Mongoose schema validation on all models
- ✅ **Role Protection** — Admin routes protected by middleware

---

## 🎨 Design System

- **Font:** Inter (Google Fonts)
- **Colors:** Neutral palette with gold accents
- **Style:** Minimalist luxury fashion aesthetic
- **Animations:** Fade-in, slide-up, scale-in transitions
- **Glass effects:** Backdrop blur on overlays
- **Responsive:** Mobile-first with breakpoints at `md` (768px) and `lg` (1024px)

---

## 📝 Default Ports & URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000/api |
| Health Check | http://localhost:5000/api/health |
| API Test UI | http://localhost:5000/test |

---

## 🗄️ Database

- **Provider:** MongoDB Atlas (cloud-hosted)
- **Database Name:** `fashion_ecommerce`
- **Collections:** `users`, `products`, `orders`

---

## 📄 License

ISC
