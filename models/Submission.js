const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, index: true },
    problemSlug: { type: String, required: true },
    submissionId: { type: String },
    source: { type: String, required: true },
    lang: String,
    memory: Number,
    timestamp: Number
  },
  { timestamps: true }
);

submissionSchema.index(
  { username: 1, submissionId: 1 },
  { unique: true, sparse: true }
);

module.exports = mongoose.model("Submission", submissionSchema);
