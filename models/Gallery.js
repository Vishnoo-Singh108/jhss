const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
  {
    title:       { type: String, required: true },
    date:        { type: String, required: true },
    description: { type: String, required: true },
    images:      [{ type: String }],  // Cloudinary URLs
    color:       { type: String, default: "#1a4a3a" },
  },
  { timestamps: true }  // ✅ adds createdAt & updatedAt automatically
);

module.exports = mongoose.model("Gallery", gallerySchema);