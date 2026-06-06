const express = require("express");

const router = express.Router();

const Notification =
require("../models/Notification");

router.get("/", async(req, res) => {

    const data =
    await Notification.find();

    res.json(data);
});

router.post("/", async(req, res) => {

    const newNotification =
    new Notification(req.body);

    await newNotification.save();

    res.json(newNotification);
});

router.delete("/:id", async(req, res) => {
    try {
        await Notification.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;