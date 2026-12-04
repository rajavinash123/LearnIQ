const express = require("express");

const {
  createAssessment,
  getAssessments,
  getAssessmentById,
  submitAssessment,
} = require("../controllers/assessment.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

// Create assessment
router.post(
  "/",
  authMiddleware,
  createAssessment
);

// Get all assessments
router.get(
  "/",
  authMiddleware,
  getAssessments
);

// Get single assessment
router.get(
  "/:id",
  authMiddleware,
  getAssessmentById
);

// Submit assessment
router.put(
  "/:id/submit",
  authMiddleware,
  submitAssessment
);

module.exports = router;