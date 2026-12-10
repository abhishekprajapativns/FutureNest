const express = require("express");
const SavedCareer = require("../models/SavedCareer");
const auth = require("../middleware/auth");

const router = express.Router();

// Get the ids of all careers saved by the logged in user
router.get("/", auth, async (req, res) => {
  try {
    const saved = await SavedCareer.find({ user: req.userId }).sort({
      createdAt: -1,
    });
    // Send only the ids, like [7, 1, 22]
    res.json(saved.map((s) => s.careerId));
  } catch (error) {
    console.log("Get saved error:", error.message);
    res.status(500).json({ message: "Something went wrong on the server" });
  }
});

// Save a career
router.post("/", auth, async (req, res) => {
  try {
    const careerId = Number(req.body.careerId);

    if (!careerId) {
      return res.status(400).json({ message: "Career id is missing" });
    }

    // If it is already saved, do nothing
    const old = await SavedCareer.findOne({ user: req.userId, careerId });
    if (!old) {
      await SavedCareer.create({ user: req.userId, careerId });
    }

    res.status(201).json({ message: "Career saved" });
  } catch (error) {
    console.log("Save career error:", error.message);
    res.status(500).json({ message: "Something went wrong on the server" });
  }
});

// Remove a saved career
router.delete("/:careerId", auth, async (req, res) => {
  try {
    await SavedCareer.deleteOne({
      user: req.userId,
      careerId: Number(req.params.careerId),
    });
    res.json({ message: "Career removed" });
  } catch (error) {
    console.log("Remove career error:", error.message);
    res.status(500).json({ message: "Something went wrong on the server" });
  }
});

module.exports = router;
