# 🛒 E-Commerce Backend API

A full-featured **RESTful backend for an e-commerce application** built using **Node.js, Express.js, and MongoDB**.
This project handles **authentication, user profiles, products, categories, carts, and orders**, following common backend best practices.

---

## 🚀 Features

### 🔐 Authentication

* User **Sign Up** with encrypted passwords (bcrypt)
* User **Sign In** with JWT-based authentication
* Secure token generation and validation

### 👤 User Profile

* Create or update user profile
* Fetch logged-in user profile

### 📦 Product Management

* Create products with image upload (Formidable)
* Fetch all products (without images for performance)
* Fetch product by ID
* Filter products by category and price range
* Update product details
* Delete products
* Serve product images dynamically

### 🗂️ Category Management

* Create categories
* Fetch all categories
* Delete categories

### 🛒 Cart System

* Add products to cart
* Prevent duplicate cart items
* Update cart item quantity/details
* Fetch cart items for logged-in user
* Remove items from cart

### 📑 Order Management

* Place orders
* Fetch all orders (admin use)
* Fetch orders for a specific user
* Update order status (done / pending)
* Delete orders

---

## 🧰 Tech Stack

* Node.js, Express.js, MongoDB & Mongoose
* JWT (JSON Web Tokens), bcrypt (password hashing), Formidable (file uploads)

---

## 📁 Project Structure

```
├── controllers
│   ├── authController.js
│   ├── profileController.js
│   ├── productController.js
│   ├── categoryController.js
│   ├── cartController.js
│   └── orderController.js
│
├── models
│   ├── userModel.js
│   ├── profileModel.js
│   ├── productModel.js
│   ├── categoryModel.js
│   ├── cartModel.js
│   └── orderModel.js
│
├── routes
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
│
├── middlewares
│   └── authMiddleware.js
│
├── server.js
└── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/ferdoushasanpr/luminabazzar-restapi.git
cd luminabazzar-restapi
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4️⃣ Run the server

```bash
node server
```

---

## 🔑 Authentication Flow

* User signs up → password is hashed → JWT token generated
* User signs in → credentials validated → JWT token returned
* Token must be sent in headers for protected routes:

```
Authorization: Bearer <token>
```

---

## 📡 API Endpoints Overview

### Auth

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | `/api/auth/signup` | Register new user |
| POST   | `/api/auth/signin` | Login user        |

### Profile

| Method | Endpoint       | Description           |
| ------ | -------------- | --------------------- |
| GET    | `/api/profile` | Get user profile      |
| POST   | `/api/profile` | Create/Update profile |

### Products

| Method | Endpoint               | Description       |
| ------ | ---------------------- | ----------------- |
| GET    | `/api/products`        | Get all products  |
| GET    | `/api/products/:id`    | Get product by ID |
| POST   | `/api/products`        | Create product    |
| PUT    | `/api/products/:id`    | Update product    |
| DELETE | `/api/products/:id`    | Delete product    |
| POST   | `/api/products/filter` | Filter products   |

### Categories

| Method | Endpoint              | Description     |
| ------ | --------------------- | --------------- |
| GET    | `/api/categories`     | Get categories  |
| POST   | `/api/categories`     | Create category |
| DELETE | `/api/categories/:id` | Delete category |

### Cart

| Method | Endpoint        | Description   |
| ------ | --------------- | ------------- |
| GET    | `/api/cart`     | Get user cart |
| POST   | `/api/cart`     | Add to cart   |
| PUT    | `/api/cart`     | Update cart   |
| DELETE | `/api/cart/:id` | Remove item   |

### Orders

| Method | Endpoint           | Description     |
| ------ | ------------------ | --------------- |
| GET    | `/api/orders`      | Get all orders  |
| GET    | `/api/orders/user` | Get user orders |
| POST   | `/api/orders`      | Create order    |
| PUT    | `/api/orders/:id`  | Update order    |
| DELETE | `/api/orders/:id`  | Delete order    |

---

## 🛡️ Security

* Password hashing using **bcrypt**
* JWT-based protected routes

---

## 🤝 Contribution

Pull requests are welcome!
Feel free to fork the project and submit improvements.

---

## 📄 License

This project is licensed under the **MIT License**.

---

### ⭐ If you like this project, give it a star on GitHub!

---
