const Stripe = require("stripe");
const dotenv = require("dotenv");
const { validationResult } = require("express-validator");
const Cart = require("../../models/Cart.js");
const Item = require("../../models/Item.js");

dotenv.config();

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const checkout = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    const { cartId } = req.body;

    const cart = await Cart.findById(cartId).populate("items");

    if (!cart)
      return res.status(404).json({
        success: false,
        msg: "Cart not found",
      });

    if (req.headers.user.userId !== cart.user.toString()) {
      return res.status(403).json({
        success: false,
        msg: "You are not authorized to access this cart",
      });
    }

    const itemIds = cart.items.map((item) => item.item);

    const items = [];

    for (let i = 0; i < itemIds.length; i++) {
      const item = await Item.findById(itemIds[i]);
      items.push(item);
    }

    const prices = [];

    for (let i = 0; i < items.length; i++) {
      const price = await stripe.prices.create({
        currency: "inr",
        unit_amount: items[i].price * 100,
        product_data: {
          name: items[i].name,
        },
      });
      prices.push(price);
    }

    const session = await stripe.checkout.sessions.create({
      success_url: `${process.env.FRONTEND_URL}/paymentSuccess/${cartId}`,
      line_items: prices.map((price, index) => ({
        price: price.id,
        quantity: cart.items[index].quantity,
      })),
      mode: "payment",
    });

    res.status(200).json({
      success: true,
      url: session.url,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

const success = async (req, res) => {
  try {
    const { cartid } = req.query;

    const cart = await Cart.findById(cartid).populate("items.item");

    await Cart.findByIdAndDelete(cartid);

    res.status(200).json({
      success: true,
      msg: "Payment successful, cart cleared",
      cart
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

module.exports = {
  checkout,
  success,
};
