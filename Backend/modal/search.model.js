const mongoose = require("mongoose");

const searchSchema = new mongoose.Schema({
  location: String,
  ipAddress: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Search", searchSchema);
