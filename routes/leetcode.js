const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Question = require("../models/Question");
const Submission = require("../models/Submission");

router.post("/solved", async (req, res) => {
  try {
    const {
      username,
      problemSlug,
      difficulty,
      topics = [],
      submissionId,
      source,
      meta,
      timestamp
    } = req.body;

    if (!username || !problemSlug || !source) {
      return res.status(400).json({ error: "Invalid payload" });
    }

    /* 1️⃣ UPSERT USER */
    let user = await User.findOne({ username });
    if (!user) {
      user = new User({ username });
    }

    /* 2️⃣ UPSERT QUESTION */
    await Question.findOneAndUpdate(
      { problemSlug },
      {
        $setOnInsert: { problemSlug },
        $set: { difficulty, topics },
        $addToSet: { solved_by: username }
      },
      { upsert: true }
    );

    /* 3️⃣ UPDATE USER STATS */
    if (!user.solvedProblems.includes(problemSlug)) {
      user.solvedProblems.push(problemSlug);
      user.stats.totalSolved++;

      if (difficulty === "Easy") user.stats.easy++;
      if (difficulty === "Medium") user.stats.medium++;
      if (difficulty === "Hard") user.stats.hard++;

      topics.forEach((t) => {
        user.stats.topics.set(t, (user.stats.topics.get(t) || 0) + 1);
      });
    }

    /* 4️⃣ STORE SUBMISSION */
    if (submissionId) {
      const submission = await Submission.findOneAndUpdate(
        { username, submissionId },
        {
          $setOnInsert: {
            username,
            submissionId,
            problemSlug,
            source,
            lang: meta?.lang,
            memory: meta?.memory,
            timestamp
          }
        },
        { upsert: true, new: true }
      );

      if (submission && !user.submissions.includes(submission._id)) {
        user.submissions.push(submission._id);
      }
    }

    await user.save();

    res.json({ success: true, username, problemSlug });
  } catch (err) {
    if (err.code === 11000) {
      return res.json({ success: true, duplicate: true });
    }
    console.error("❌ Ingest error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
