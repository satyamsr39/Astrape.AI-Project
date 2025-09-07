const User = require("../models/User");

// GET Cart
exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("cart.itemId");
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// ADD to Cart
exports.addToCart = async (req, res) => {
  try {
    const { itemId, qty } = req.body;
    if (!itemId || qty <= 0) {
      return res.status(400).json({ error: "Invalid item or quantity" });
    }

    const user = await User.findById(req.user.id);

    const existing = user.cart.find(c => c.itemId.toString() === itemId);
    if (existing) {
      existing.qty += qty;
    } else {
      user.cart.push({ itemId, qty });
    }

    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// REMOVE from Cart
exports.removeFromCart = async (req, res) => {
  try {
    const { qty } = req.body; // body optional
    const { itemId } = req.params;

    const user = await User.findById(req.user.id);

    const existing = user.cart.find(c => c.itemId.toString() === itemId);
    if (!existing) {
      return res.status(404).json({ error: "Item not in cart" });
    }

    if (qty && qty > 0) {
      existing.qty -= qty;
    } else {
      existing.qty = 0; // remove completely
    }

    user.cart = user.cart.filter(c => c.qty > 0);
    await user.save();
    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
