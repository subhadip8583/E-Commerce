const Cart = require("../../models/Cart");

const deleteCartItem = async (req, res) => {
  try {
    const { userId } = req.headers.user;
    const { itemId } = req.params;

    if (!itemId) {
      return res.status(400).json({ success: false, message: "Item ID required" });
    }

    const updatedCart = await Cart.findOneAndUpdate(
      { user: userId },
      { $pull: { items: { item: itemId } } },
      { new: true }
    );

    if (!updatedCart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    return res.status(200).json({ success: true, message: "Item removed from cart", cart: updatedCart });
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

module.exports = { deleteCartItem };
