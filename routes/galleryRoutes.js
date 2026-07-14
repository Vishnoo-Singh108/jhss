require("dotenv").config();
const express = require("express");
const router = express.Router();
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;
const Gallery = require("../models/Gallery");

// ✅ Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ Multer storage → directly uploads to Cloudinary
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "school-gallery",
    allowed_formats: ["jpg", "jpeg", "png", "webp"],
    transformation: [{ width: 1200, quality: "auto" }],
  },
});

const upload = multer({ storage });

// GET all gallery items
router.get("/", async (req, res) => {
  try {
    const data = await Gallery.find().sort({ date: -1 }); // ✅ sort by date now
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new gallery item — now accepts real image files
router.post("/", upload.array("images", 10), async (req, res) => {
  try {
    // Extract Cloudinary URLs from uploaded files
    const imageUrls = req.files ? req.files.map((f) => f.path) : [];

    const item = new Gallery({
      title: req.body.title,
      date: req.body.date,
      description: req.body.description,
      color: req.body.color,
      images: imageUrls, // ✅ Cloudinary URLs, not base64
    });

    await item.save();
    console.log("Saved:", item.title, "| Images:", imageUrls.length);
    res.json(item);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE gallery item + also remove images from Cloudinary
router.delete("/:id", async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });

    // ✅ Delete each image from Cloudinary
    for (const url of item.images) {
      try {
        const parts = url.split("/");
        const filename = parts[parts.length - 1].split(".")[0];
        const publicId = `school-gallery/${filename}`;
        await cloudinary.uploader.destroy(publicId);
        console.log("Deleted from Cloudinary:", publicId);
      } catch (cloudErr) {
        console.log("Cloudinary delete error:", cloudErr.message);
        // Continue even if one image delete fails
      }
    }

    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;