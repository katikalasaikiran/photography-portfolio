const mongoose = require("mongoose");

const MediaSchema = new mongoose.Schema({
  title: { type: String },
  url: { type: String, required: true }, // Cloudinary URL
  public_id: { type: String, required: true }, // Needed to delete from Cloudinary
  type: { type: String, enum: ["image", "video"], default: "image" },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Media", MediaSchema);
