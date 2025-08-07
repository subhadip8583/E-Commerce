const { validationResult } = require("express-validator");
const Item = require("../../models/Item");
const cloudinary = require("../../utils/cloudinary");
const fs = require("fs");

const create = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { itemNumber, name, description, price, quantityAvailable } = req.body;

  try {
    const existingItem = await Item.findOne({
      $or: [{ name }, { itemNumber }],
    });

    if (existingItem) {
      return res.status(400).json({
        success: false,
        message: "Item name or number must be unique",
      });
    }

    // Upload each image to Cloudinary
    const uploadedImageUrls = [];

    for (const file of req.files) {
      const result = await cloudinary.uploader.upload(file.path);
      uploadedImageUrls.push(result.secure_url);
      await fs.promises.unlink(file.path);
    }

    const newItem = new Item({
      itemNumber,
      name,
      description,
      price,
      quantityAvailable,
      imgUrl: uploadedImageUrls, // Save array of Cloudinary URLs
    });

    await newItem.save();

    return res.status(201).json({ success: true, item: newItem });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { create };
