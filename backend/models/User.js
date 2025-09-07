const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  itemId: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
  qty: { type: Number, default: 1 }
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  cart: [cartSchema]
});

module.exports = mongoose.model("User", userSchema);
