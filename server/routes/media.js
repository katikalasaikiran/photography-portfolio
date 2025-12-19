const express = require("express");
const router = express.Router();
const { upload, cloudinary } = require("../config/cloudinary");
const Media = require("../models/Media");
const auth = require("../middleware/authMiddleware");

// @route   POST api/media/upload
// @desc    Upload photo or video (Private)
router.post("/upload", [auth, upload.single("file")], async (req, res) => {
  try {
    const { title, categoryId, type } = req.body;

    const newMedia = new Media({
      title,
      url: req.file.path, // The Cloudinary URL
      public_id: req.file.filename, // Needed to delete later
      type: type || "image",
      category: categoryId,
    });

    await newMedia.save();
    res.json(newMedia);
  } catch (err) {
    console.error(err);
    res.status(500).send("Upload Failed");
  }
});

// @route   GET api/media
// @desc    Get all media items (Public)
router.get("/", async (req, res) => {
  try {
    // .populate('category') joins the Category data to the Media data
    const gallery = await Media.find().populate("category", "name");
    res.json(gallery);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// @route   DELETE api/media/:id
// @desc    Delete media from DB and Cloudinary (Private)
router.delete("/:id", auth, async (req, res) => {
  try {
    console.log("Delete request for ID:", req.params.id); // Debug log
    const media = await Media.findById(req.params.id);

    if (!media) {
      console.log("Media not found in DB");
      return res.status(404).json({ msg: "Media not found" });
    }

    // Delete from Cloudinary
    if (media.public_id) {
      await cloudinary.uploader.destroy(media.public_id);
      console.log("Deleted from Cloudinary:", media.public_id);
    }

    // Delete from MongoDB
    await media.deleteOne();
    console.log("Deleted from MongoDB");

    res.json({ msg: "Media removed successfully" });
  } catch (err) {
    console.error("Delete Error:", err); // This will show in your terminal
    res.status(500).send("Server Error during deletion");
  }
});

module.exports = router;
