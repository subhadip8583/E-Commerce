const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  itemNumber: {
    type: String, // or use Number if you're strictly using digits
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: [0.01, "Price must be greater than 0"]
  },
  quantityAvailable: {
    type: Number,
    required: true,
    min: [0, "Quantity cannot be negative"]
  },
  imgUrl: {
  type: [String], // Array of image URLs
  required: true,
}

}, {
  timestamps: true
});

module.exports = mongoose.model("Item", itemSchema);
