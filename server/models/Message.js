const express = require("express");
const router = express.Router();
const Message = require("../models/Message");
const auth = require("../middleware/authMiddleware");

// 1. POST a message (Public - for clients)
router.post("/", async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.json({ msg: "Message sent successfully!" });
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// 2. GET all messages (Private - for Admin only)
router.get("/", auth, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
