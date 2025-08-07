const Item = require("../../models/Item");
const Cart = require("../../models/Cart");
const User = require("../../models/User");

const add = async (req, res) => {
  try {
    const { itemId, quantity } = req.body;

    const userData = req.headers.user;

    if (!userData || !userData.userId) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    const userId = userData.userId;

    if (!itemId || !quantity || quantity <= 0) {
      return res.status(400).json({ success: false, message: "Invalid input" });
    }

    // Ensure item exists
    const item = await Item.findById(itemId);
    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    // Ensure user exists
    const user = await User.findById(userId);
    if (!user) {
      return res
        .status(403)
        .json({ success: false, message: "User not found" });
    }

    // Find existing cart
    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      // Create new cart if none exists
      const newCart = new Cart({
        user: userId,
        items: [{ item: itemId, quantity }],
      });
      await newCart.save();
    } else {
      const existingItem = cart.items.find(
        (itemObj) => itemObj.item.toString() === itemId
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.items.push({ item: itemId, quantity });
      }

      await cart.save();
    }

    return res
      .status(200)
      .json({ success: true, message: "Item added to cart" });
  } catch (err) {
    console.error("Cart add error:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { add };
