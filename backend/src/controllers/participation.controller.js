const Submission = require("../models/submission.model");

// For demo: simple in-memory or static questions — replace with DB or CMS later
const questionBank = {
  round1: {
    mcqs: [
      { id: "r1q1", question: "What is 2+2?", options: ["3", "4", "5", "22"] },
      { id: "r1q2", question: "Which is a programming language?", options: ["HTML", "CSS", "Python", "SQL"] },
    ],
    coding: { id: "r1c1", prompt: "Write a function to reverse a string." },
  },
  round2: {
    mcqs: [
      { id: "r2q1", question: "What is time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"] },
      { id: "r2q2", question: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"] },
    ],
    coding: { id: "r2c1", prompt: "Implement merge sort (brief explanation/code accepted)." },
  },
};

exports.getQuestions = async (req, res) => {
  const round = req.params.round;
  const q = questionBank[round] || { mcqs: [], coding: null };
  res.json(q);
};

exports.saveSubmission = async (req, res) => {
  try {
    const { userId, round, answers, submittedAt } = req.body;
    const doc = new Submission({ userId, round, answers, submittedAt });
    await doc.save();
    res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
};

exports.getSubmissionsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const docs = await Submission.find({ userId }).sort({ submittedAt: -1 });
    res.json(docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
};