const mongoose = require("mongoose");
const cartItemSchema = require("./CartItem");

const cartSchema = new mongoose.Schema({
  items: [cartItemSchema],
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
});

module.exports = mongoose.model("Cart", cartSchema);
