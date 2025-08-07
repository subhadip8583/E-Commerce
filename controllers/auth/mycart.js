
const User = require('../../models/User');
const Cart = require('../../models/Cart');


const cartitem = async (req, res) => {
  try {
    const email = req.headers.user?.email; // ✅ read from req.headers.user

    if (!email) {
      return res.status(401).json({ success: false, message: "Unauthorized: email missing" });
    }

    const user = await User.findOne({ email });
    

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cart = await Cart.findOne({ user: user._id }).populate("items.item");

    

    if (!cart) {
      return res.status(200).json({ success: true, items: [] });
    }

    res.status(200).json({ success: true, cart, items: cart.items });
  } catch (err) {
    console.error("Fetch Cart Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
module.exports = {cartitem};