const express = require("express");
const router = express.Router();
const { getCart, addToCart, removeFromCart } = require("../controllers/cartController");
const authMiddleware = require("../middleware/auth"); // ensures user is logged in

// GET /api/cart - Get current user's cart
router.get("/", authMiddleware, getCart);

// POST /api/cart - Add item to cart
router.post("/", authMiddleware, addToCart);

// DELETE /api/cart/:itemId - Remove item or decrease qty
router.delete("/:itemId", authMiddleware, removeFromCart);

module.exports = router;
