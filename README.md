# 🛒 E-Commerce Backend

This is the **backend service** for the E-Commerce platform, built with **Node.js, Express, and MongoDB**.  
It provides RESTful APIs for authentication, product management, cart, orders, and payment handling.  

---

## 🚀 Features

- 🔐 User authentication & authorization (JWT)
- 👤 User management (register, login, profile update)
- 📦 Product CRUD operations (Admin only for create/update/delete)
- 🛍️ Cart and order management
- 💳 Payment integration (Stripe/PayPal – configurable)
- 📧 Email notifications (optional)
- 🌐 Secure API with CORS, Helmet, and dotenv

---

## 🗂️ Project Structure

```
backend/
│── config/           # Database & environment configuration
│── controllers/      # Route controllers (business logic)
│── models/           # Mongoose models (User, Product, Order, etc.)
│── routes/           # Express routes
│── middleware/       # Auth, error handling, validation
│── utils/            # Helper functions
│── server.js         # App entry point
│── package.json
│── .env.example
```

---

## ⚙️ Installation & Setup

Clone the repo:

```bash
git clone https://github.com/subhadip8583/E-Commerce.git
cd E-Commerce
```

Install dependencies:

```bash
npm install
```

Set up environment variables:  

Create a `.env` file in the root:

```env
PORT=5000
MONGO_URI=your_mongo_connection_string
JWT_SECRET=your_jwt_secret
PAYMENT_GATEWAY_KEY=your_payment_key
EMAIL_SERVICE_KEY=your_email_key
```

---

## ▶️ Running the Server

Start in development mode:

```bash
npm run dev
```

Start in production mode:

```bash
npm start
```

The server will run at:  
👉 `http://localhost:5000`

---

## 📡 API Endpoints

| Method | Endpoint              | Description              | Auth |
|--------|-----------------------|--------------------------|------|
| POST   | `/api/auth/register`  | Register a new user      | No   |
| POST   | `/api/auth/login`     | Login user               | No   |
| GET    | `/api/users/me`       | Get logged-in user info  | Yes  |
| GET    | `/api/products`       | Get all products         | No   |
| POST   | `/api/products`       | Add new product          | Yes (Admin) |
| PUT    | `/api/products/:id`   | Update product           | Yes (Admin) |
| DELETE | `/api/products/:id`   | Delete product           | Yes (Admin) |
| POST   | `/api/orders`         | Create new order         | Yes  |
| GET    | `/api/orders/:id`     | Get order details        | Yes  |

---

## 🧪 Testing the API

Use [Postman](https://www.postman.com/) or [Insomnia](https://insomnia.rest/) to test endpoints.  
Example login request:

```json
POST /api/auth/login
{
  "email": "subhadip8583@gmail.com",
  "password": "123456"
}
```

---

## 📦 Deployment

- Backend can be deployed to **Render**.
- Database hosted on **MongoDB Atlas**.
- Remember to set environment variables in your hosting platform.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature-name`)
3. Commit changes (`git commit -m "Added new feature"`)
4. Push to branch (`git push origin feature-name`)
5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License.  
Feel free to use and modify for your own projects.

---

## 👨‍💻 Author

Developed by **[Subhadip Adhikary](https://github.com/subhadip8583)**  
