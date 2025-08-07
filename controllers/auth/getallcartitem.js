const Cart = require("../../models/Cart");

 const getcitem=async (req, res) => {
  try {
    const userId = req.userId; // set by verifyAccessToken middleware

    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    res.json({ success: true, items: cart.items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
}
module.exports =  {getcitem} ;