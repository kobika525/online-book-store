const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

router.get("/", async (req, res) => {
  const data = await Request.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  const data = await Request.create(req.body);
  res.json(data);
});

module.exports = router;