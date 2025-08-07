const express = require("express");
const app = express();
const connectToMongo = require("./db");
const port = 5000;
const dotenv = require("dotenv");
dotenv.config(); // Load environment variables from .env file
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// backend/server.js or backend/app.js
const cors = require("cors");

app.use(cors());

// 🟩 Enable EJS View Engine
const path = require("path"); // 🟩
app.set("view engine", "ejs"); // 🟩
app.set("views", path.join(__dirname, "views")); // 🟩

// 🟩 Serve static files if needed (optional)
app.use(express.static(path.join(__dirname, "public"))); // 🟩

// Middleware
app.use(express.json({ limit: '5000mb' }));
app.use(express.urlencoded({ limit: '5000mb', extended: true }));

// Routes
app.use("/user", require("./routes/auth"));
app.use("/item", require("./routes/items"));
app.use("/shipping", require("./routes/shippingAddress"));
app.use("/payment", require("./routes/payment.js"));
// Register the route with a base path

// 🟩 EJS-rendered route (Example)
app.get("/", (req, res) => {
  res.render("index.ejs", { title: "Home Page", name: "Subhadip" }); // 🟩
});
app.post("/checkout", async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: "Node.js and Express book",
          },
          unit_amount: 50 * 100,
        },
        quantity: 1,
      },
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: "JavaScript T-Shirt",
          },
          unit_amount: 20 * 100,
        },
        quantity: 2,
      },
    ],
    mode: "payment",
    shipping_address_collection: {
      allowed_countries: ["US", "BR"],
    },
    success_url: `${process.env.BASE_URL}/complete?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.BASE_URL}/cancel`,
  });

  res.redirect(session.url);
});

app.get("/complete", async (req, res) => {
  const result = Promise.all([
    stripe.checkout.sessions.retrieve(req.query.session_id, {
      expand: ["payment_intent.payment_method"],
    }),
    stripe.checkout.sessions.listLineItems(req.query.session_id),
  ]);

  console.log(JSON.stringify(await result));

  res.send("Your payment was successful");
});

app.get("/cancel", (req, res) => {
  res.redirect("/");
});
// Start server
app.listen(port, () => {
  console.log(` app listening on port ${port}`);
});
connectToMongo();
