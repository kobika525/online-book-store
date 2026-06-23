const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  userId: String,
  productName: String,
  message: String
});

module.exports = mongoose.model("Request", requestSchema);