const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      index: true
    },

    solvedProblems: {
      type: [String],
      default: []
    },

    submissions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Submission"
      }
    ],

    stats: {
      totalSolved: { type: Number, default: 0 },
      easy: { type: Number, default: 0 },
      medium: { type: Number, default: 0 },
      hard: { type: Number, default: 0 },
      topics: {
        type: Map,
        of: Number,
        default: () => new Map()
      }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
