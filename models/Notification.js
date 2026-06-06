const mongoose = require("mongoose");

const notificationSchema =
new mongoose.Schema({
    title: String,
    date: String,
    type: String,
    content: String
});

module.exports =
mongoose.model(
   "Notification",
   notificationSchema
);