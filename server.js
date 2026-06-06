

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cloudinary = require("cloudinary").v2;

const notificationRoutes = require("./routes/notificationRoutes");
const galleryRoutes = require("./routes/galleryRoutes");

const app = express();

// ✅ Cloudinary config (reads from .env)
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Export so routes can use it
module.exports.cloudinary = cloudinary;

app.use(cors());
app.use(express.json({ limit: "10mb" })); // reduced — no more base64
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use("/notifications", notificationRoutes);
app.use("/gallery", galleryRoutes);

// ✅ MongoDB uses env variable, no hardcoded credentials
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});