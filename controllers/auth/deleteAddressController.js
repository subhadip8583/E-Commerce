const ShippingAddress = require("../../models/ShippingAddress");

const deleteAddress = async (req, res) => {
  try {
    const userId = req.headers.user.userId;

    const deleted = await ShippingAddress.findOneAndDelete({ userId, isDefault: true });

    if (!deleted) {
      return res.status(404).json({ error: "Default address not found" });
    }

    res.json({ message: "Shipping address deleted successfully", address: deleted });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ error: "Failed to delete address" });
  }
};

module.exports = deleteAddress;
