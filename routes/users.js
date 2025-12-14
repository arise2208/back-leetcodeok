const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* USER PROFILE */
router.get("/:username", async (req, res) => {
  try {
    const user = await User.findOne(
      { username: req.params.username },
      {
        _id: 0,
        username: 1,
        solvedProblems: 1,
        stats: 1,
        createdAt: 1,
        updatedAt: 1
      }
    );

    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

/* USER STATS */
router.get("/:username/stats", async (req, res) => {
  try {
    const user = await User.findOne(
      { username: req.params.username },
      { _id: 0, username: 1, stats: 1 }
    );

    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

/* USER SOLVED */
router.get("/:username/solved", async (req, res) => {
  try {
    const user = await User.findOne(
      { username: req.params.username },
      { _id: 0, username: 1, solvedProblems: 1 }
    );

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({
      username: user.username,
      solvedCount: user.solvedProblems.length,
      solvedProblems: user.solvedProblems
    });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
