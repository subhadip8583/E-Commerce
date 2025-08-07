const ShippingAddress = require("../../models/ShippingAddress");

const addAddress = async (req, res) => {
  try {
    const userInfo = req.headers.user;
    if (!userInfo || !userInfo.userId) {
      return res.status(400).json({ error: "User ID missing in request headers" });
    }

    const newAddress = new ShippingAddress({
      ...req.body,
      userId: userInfo.userId,
    });

    await newAddress.save();

    res.status(201).json({
      message: "Shipping address added successfully",
      address: newAddress,
    });
  } catch (error) {
    console.error("Error while saving shipping address:", error);
    res.status(500).json({ error: "Failed to add shipping address" });
  }
};

module.exports = addAddress;
