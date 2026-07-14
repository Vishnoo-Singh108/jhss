const mongoose = require("mongoose");



const notificationSchema = new mongoose.Schema(
  {
    title: String,
    date: { type: Date, required: true },
    type: String,
    content: String,
  },
  { timestamps: true } // adds createdAt & updatedAt automatically
);

module.exports = mongoose.model("Notification", notificationSchema);