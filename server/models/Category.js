const mongoose = require("mongoose");



const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  price: { type: String }, // e.g., "Starting at $500"
});

module.exports = mongoose.model("Category", CategorySchema);
