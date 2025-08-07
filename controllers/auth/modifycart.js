const Cart = require("../../models/Cart");
const Item = require("../../models/Item");

const modifyCart = async (req, res) => {
  try {
    const { itemId, quantity } = req.body;
    const { userId } = req.headers.user; // populated from verifyAccessToken

    if (!itemId || quantity === undefined || quantity < 0) {
      return res.status(400).json({ success: false, message: "Invalid input" });
    }

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      (itemObj) => itemObj.item.toString() === itemId
    );

    if (itemIndex === -1) {
      return res.status(404).json({ success: false, message: "Item not in cart" });
    }

    if (quantity === 0) {
      cart.items.splice(itemIndex, 1); // Remove item
    } else {
      cart.items[itemIndex].quantity = quantity; // Update quantity
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      cart,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = { modifyCart };
