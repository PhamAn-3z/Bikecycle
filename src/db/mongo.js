const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/bike");

module.exports = mongoose;
// Có mongoose từ mongo