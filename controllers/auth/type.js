const User = require('../../models/User');

const typelog = async (req, res) => {
  try {
    // ✅ Get userId from headers.user (as set by your middleware)
    const { userId } = req.headers.user;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      type: user.type, // "admin" or "user"
    });
  } catch (err) {
    console.error("TypeLog Error:", err.message); // for backend debugging
    return res.status(500).json({ message: "Server error" });
  }
};


module.exports = { typelog };
