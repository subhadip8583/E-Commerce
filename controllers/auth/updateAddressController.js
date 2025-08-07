const ShippingAddress = require("../../models/ShippingAddress");

const updateAddress = async (req, res) => {
  try {
    const userId = req.headers.user.userId;

    const updated = await ShippingAddress.findOneAndUpdate(
      { userId, isDefault: true },   // Only update the default one
      { $set: req.body },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: "Default address not found" });
    }

    res.json({ message: "Shipping address updated successfully", address: updated });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ error: "Failed to update address" });
  }
};

module.exports = updateAddress;
