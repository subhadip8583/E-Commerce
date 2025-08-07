// controllers/item/updateItemController.js
const { validationResult } = require("express-validator");
const Item = require("../../models/Item");
const cloudinary = require("../../utils/cloudinary");
const fs = require("fs");

const up = async (req, res) => {
 
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { id } = req.params;
  const updates = { ...req.body };

  try {
    // ✅ Upload single image
    if (req.files && req.files && req.files.length === 1) {
      
      const singleImg = req.files[0];
      const result = await cloudinary.uploader.upload(singleImg.path, {
        folder: "item_images",
      });
      updates.imgUrl = [result.secure_url];
      await fs.promises.unlink(singleImg.path); // remove temp file
    }

    // ✅ Upload multiple images
    else if (req.files && req.files.length > 0) {
      const urls = [];

      for (const img of req.files) {
        const result = await cloudinary.uploader.upload(img.path, {
          folder: "item_images",
        });
        urls.push(result.secure_url);
        await fs.promises.unlink(img.path);
      }

      updates.imgUrl = urls;
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    res.status(200).json({ success: true, item: updatedItem });
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = { up };
