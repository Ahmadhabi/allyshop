# 💎 ALLYSHOP (Aylle Shop) - E-Commerce Backend API

Modern, secure, and production-ready REST API backend for **ALLYSHOP** built with **Node.js, Express.js, MongoDB (Mongoose), JWT Authentication, and bcrypt password hashing**.

---

## 🚀 Quick Start Guide

### 1. Installation
Navigate to the backend directory and install all required dependencies:
```bash
cd backend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the `backend/` directory (or modify the existing one):
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/allyshop
JWT_SECRET=allyshop_secure_jwt_secret_key_2026_pk
CLIENT_URL=http://localhost:5500,http://127.0.0.1:5500,http://localhost:3000
```

### 3. Seed Initial Products & Admin Account
Populate the database with the Aylle Shop product catalog and create the default administrator:
```bash
npm run seed
```
* **Default Admin Email:** `admin@allyshop.pk`
* **Default Admin Password:** `AdminPassword123!`

### 4. Run the Server
* **Development mode (with nodemon auto-restart):**
  ```bash
  npm run dev
  ```
* **Production mode:**
  ```bash
  npm start
  ```
* **Run Automated Verification Tests:**
  ```bash
  npm test
  ```

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection logic via Mongoose
├── controllers/
│   ├── authController.js     # User registration, login, and profile
│   ├── productController.js  # Product CRUD, filters, search & pagination
│   └── orderController.js    # Order checkout, tracking ID & management
├── middleware/
│   ├── auth.js               # JWT verification & role-based access control
│   └── errorMiddleware.js    # Centralized 404 and global error handling
├── models/
│   ├── User.js               # User schema with bcrypt password hashing
│   ├── Product.js            # Product catalog schema
│   └── Order.js              # Order schema with tracking ID & status history
├── routes/
│   ├── authRoutes.js         # /api/auth endpoints
│   ├── productRoutes.js      # /api/products endpoints
│   └── orderRoutes.js        # /api/orders endpoints
├── utils/
│   └── generateToken.js      # JWT token generator
├── .env                      # Environment variables (git ignored)
├── .env.example              # Template environment variables
├── .gitignore                # Git exclusions
├── package.json              # NPM dependencies and scripts
├── seeder.js                 # Product catalog & admin seeder
├── server.js                 # Main Express server entry point
└── test-api.js               # Automated API test suite
```

---

## 📡 API Endpoints Documentation

### 🛡️ Authentication Endpoints (`/api/auth`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Login with email & password, returns JWT token |
| `GET` | `/api/auth/profile` | Private | Get logged-in user profile (`Bearer <token>`) |
| `PUT` | `/api/auth/profile` | Private | Update user profile / password |
| `GET` | `/api/auth/users` | Admin | Get list of all registered users |

#### Register Payload Example:
```json
{
  "name": "Ayesha Khan",
  "email": "ayesha@example.com",
  "password": "Password123!",
  "phone": "03148604291",
  "address": {
    "street": "Street 4, Phase 5",
    "city": "Lahore",
    "country": "Pakistan"
  }
}
```

---

### 🛍️ Products Endpoints (`/api/products`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | Public | List products (Supports `category`, `keyword`, `isFlashSale`, `isBestSeller`, `sort`, `page`, `limit`) |
| `GET` | `/api/products/:id` | Public | Get single product by MongoDB ID or slug (e.g. `aylle-01`) |
| `POST` | `/api/products` | Admin | Add a new product to store |
| `PUT` | `/api/products/:id` | Admin | Update existing product details |
| `DELETE`| `/api/products/:id` | Admin | Delete a product from store |

#### Query Parameters for `GET /api/products`:
* `?category=jewelry` / `pressons` / `nail-paints` / `deals`
* `?keyword=handchain` (searches title, description, category)
* `?isFlashSale=true`
* `?isBestSeller=true`
* `?sort=price_asc` / `price_desc` / `rating` / `popular`
* `?page=1&limit=10`

---

### 📦 Orders & Tracking Endpoints (`/api/orders`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/orders` | Public / Guest | Place a new order (Cash on Delivery or Online). Automatically generates a unique `trackingId` |
| `GET` | `/api/orders/track/:trackingId` | Public | Live Order Tracking using Tracking ID (e.g. `AYLLE-948215`) |
| `GET` | `/api/orders/my-orders` | Private | Get orders placed by current logged-in user |
| `GET` | `/api/orders` | Admin | List all orders with filters (`status`, `search`, `page`, `limit`) |
| `GET` | `/api/orders/:id` | Private/Admin| Get single order by MongoDB ID or tracking ID |
| `PUT` | `/api/orders/:id/status`| Admin | Update order status (`Pending`, `Confirmed`, `Processing`, `Dispatched`, `Out for Delivery`, `Delivered`, `Cancelled`) |
| `DELETE`| `/api/orders/:id` | Admin | Delete an order |

#### Place Order Request Payload Example:
```json
{
  "customer": {
    "name": "Fatima Zahra",
    "phone": "03148604291",
    "email": "fatima@example.com",
    "city": "Karachi",
    "address": "House 12-B, Block 4, Clifton",
    "notes": "Please call before delivery"
  },
  "orderItems": [
    {
      "productId": "aylle-01",
      "name": "Black Floral Handchain",
      "image": "assets/images/black-floral-handchain-clean.png",
      "shade": "Black Floral & Gold",
      "price": 650,
      "quantity": 2,
      "subtotal": 1300
    }
  ],
  "subtotal": 1300,
  "shippingFee": 200,
  "discountAmount": 130,
  "couponCode": "AYLLE10",
  "totalAmount": 1370,
  "paymentMethod": "Cash on Delivery (COD)"
}
```

#### Order Tracking Response Example:
```json
{
  "success": true,
  "data": {
    "trackingId": "AYLLE-649102",
    "orderStatus": "Dispatched",
    "paymentStatus": "Pending",
    "paymentMethod": "Cash on Delivery (COD)",
    "customerName": "Fatima Zahra",
    "city": "Karachi",
    "totalAmount": 1370,
    "orderItems": [...],
    "statusHistory": [
      { "status": "Pending", "note": "Order placed by customer", "timestamp": "2026-10-03T08:00:00.000Z" },
      { "status": "Confirmed", "note": "Order confirmed via phone", "timestamp": "2026-10-03T08:30:00.000Z" },
      { "status": "Dispatched", "note": "Parcel handed over to courier", "timestamp": "2026-10-03T09:15:00.000Z" }
    ]
  }
}
```

---

## 🔒 Security & Best Practices Implemented
* **Password Hashing**: Stored with salted `bcrypt` (work factor 10).
* **JWT Tokens**: Secure authentication tokens signed with `process.env.JWT_SECRET`.
* **CORS**: Configured with allowed frontend origins and methods.
* **Environment Isolation**: `.env` is excluded in `.gitignore` to prevent secret leaks.
* **Input Validation**: Mongoose schemas and controller-level validation for data integrity.
* **Centralized Error Handling**: Structured JSON error responses across all routes.
