const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    round: { type: String, required: true },
    answers: { type: Object, default: {} }, // { mcqs: {...}, code: "..." }
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Submission", SubmissionSchema);