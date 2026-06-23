const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// get cart
router.get("/:userId", async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId });
  res.json(cart);
});

// add/update cart
router.post("/", async (req, res) => {
  const cart = await Cart.findOneAndUpdate(
    { userId: req.body.userId },
    req.body,
    { upsert: true, new: true }
  );
  res.json(cart);
});

module.exports = router;