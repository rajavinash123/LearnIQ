const express = require("express");

const {
  startQuizAttempt,
  getQuizAttempt,
  submitQuizAttempt,
} = require("../controllers/quizAttempt.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

// Start quiz attempt
router.post("/", authMiddleware, startQuizAttempt);

// Get quiz attempt
router.get("/:id", authMiddleware, getQuizAttempt);

// Submit quiz attempt
router.put("/:id/submit", authMiddleware, submitQuizAttempt);

module.exports = router;