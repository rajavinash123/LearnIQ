const express = require("express");

const {
  getLatestLearningPlan,
  createLearningPlan,
} = require(
  "../controllers/learningPlan.controller"
);

const authMiddleware = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  createLearningPlan
);

router.get(
  "/",
  authMiddleware,
  getLatestLearningPlan
);

module.exports = router;