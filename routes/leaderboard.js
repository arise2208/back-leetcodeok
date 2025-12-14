const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.get("/", async (req, res) => {
  try {
    const users = await User.find(
      { "stats.totalSolved": { $exists: true } },
      {
        _id: 0,
        username: 1,
        "stats.totalSolved": 1,
        "stats.easy": 1,
        "stats.medium": 1,
        "stats.hard": 1
      }
    )
      .sort({ "stats.totalSolved": -1 })
      .limit(50);

    res.json({ count: users.length, leaderboard: users });
  } catch (err) {
    console.error("❌ Leaderboard error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
