const mongoose = require("mongoose");

const bikeSchema = new mongoose.Schema({
  title: String,
  price: Number,
  status: String,
});

module.exports = mongoose.model("Bike", bikeSchema);
// Tạo ra model của Bike cho mongoose