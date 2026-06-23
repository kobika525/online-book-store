const express = require("express");
const router = express.Router();
const Wishlist = require("../models/Wishlist");

router.get("/:userId", async (req, res) => {
  const list = await Wishlist.findOne({ userId: req.params.userId });
  res.json(list);
});

router.post("/", async (req, res) => {
  const list = await Wishlist.findOneAndUpdate(
    { userId: req.body.userId },
    req.body,
    { upsert: true, new: true }
  );
  res.json(list);
});

module.exports = router;