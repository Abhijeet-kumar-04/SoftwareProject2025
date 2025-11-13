const express = require("express");
const router = express.Router();
const controller = require("../controllers/participation.controller");

router.get("/questions/:round", controller.getQuestions);
router.post("/submissions", controller.saveSubmission);
router.get("/submissions/:userId", controller.getSubmissionsByUser);

module.exports = router;