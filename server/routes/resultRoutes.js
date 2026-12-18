const express = require("express");
const Result = require("../models/Result");
const auth = require("../middleware/auth");

const router = express.Router();

// Save a result. "auth" makes sure the user is logged in.
router.post("/", auth, async (req, res) => {
  try {
    const { classId, topTag, counts } = req.body;

    // Check that nothing is missing
    if (!classId || !topTag || !counts) {
      return res.status(400).json({ message: "Result data is missing" });
    }

    // Save it, with the id of the logged in user
    const result = await Result.create({
      user: req.userId,
      classId,
      topTag,
      counts,
    });

    res.status(201).json({ message: "Result saved", result });
  } catch (error) {
    console.log("Save result error:", error.message);
    res.status(500).json({ message: "Something went wrong on the server" });
  }
});

// Get all results of the logged in user, newest first
router.get("/me", auth, async (req, res) => {
  try {
    const results = await Result.find({ user: req.userId }).sort({
      createdAt: -1,
    });
    res.json(results);
  } catch (error) {
    console.log("Get results error:", error.message);
    res.status(500).json({ message: "Something went wrong on the server" });
  }
});

// Delete all results of the logged in user
router.delete("/me", auth, async (req, res) => {
  try {
    await Result.deleteMany({ user: req.userId });
    res.json({ message: "All results deleted" });
  } catch (error) {
    console.log("Delete results error:", error.message);
    res.status(500).json({ message: "Something went wrong on the server" });
  }
});

module.exports = router;
