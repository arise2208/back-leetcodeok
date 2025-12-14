const express = require("express");
const router = express.Router();
const Question = require("../models/Question");

router.get("/", async (req, res) => {
  const questions = await Question.find(
    {},
    { _id: 0, problemSlug: 1, difficulty: 1, topics: 1 }
  ).limit(100);

  res.json({ count: questions.length, questions });
});

router.get("/:slug", async (req, res) => {
  const q = await Question.findOne(
    { problemSlug: req.params.slug },
    { _id: 0 }
  );

  if (!q) return res.status(404).json({ error: "Question not found" });
  res.json(q);
});

module.exports = router;
