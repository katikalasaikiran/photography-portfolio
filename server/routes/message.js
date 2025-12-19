const express = require("express");
const router = express.Router();
const Message = require("../models/Message");
const auth = require("../middleware/authMiddleware");

// 1. POST a message (Public - for clients to send you inquiries)
router.post("/", async (req, res) => {
  try {
    const newMessage = new Message(req.body);
    await newMessage.save();
    res.json({ msg: "Message sent successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// 2. GET all messages (Private - so you can read them in Admin)
router.get("/", auth, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
