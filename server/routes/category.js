const express = require("express");
const router = express.Router();
const Category = require("../models/Category");
const auth = require("../middleware/authMiddleware");

// @route   POST api/category
// @desc    Add a new category (Private)
router.post("/", auth, async (req, res) => {
  try {
    const { name } = req.body;
    // Create a slug (e.g., "Wedding Photography" -> "wedding-photography")
    const slug = name.toLowerCase().split(" ").join("-");

    const newCategory = new Category({ name, slug });
    await newCategory.save();
    res.json(newCategory);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

// @route   GET api/category
// @desc    Get all categories (Public)
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

router.post("/", auth, async (req, res) => {
  try {
    const { name, price } = req.body; // Added price here
    const slug = name.toLowerCase().split(" ").join("-");
    const newCategory = new Category({ name, slug, price }); // Added price here
    await newCategory.save();
    res.json(newCategory);
  } catch (err) {
    res.status(500).send("Server Error");
  }
});

module.exports = router;
