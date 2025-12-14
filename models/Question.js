const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    problemSlug: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard", null],
      default: null
    },
    topics: {
      type: [String],
      default: []
    },
    solved_by: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);
