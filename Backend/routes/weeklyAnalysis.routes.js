const express = require("express");

const {
  getLatestWeeklyAnalysis,
  generateWeeklyAnalysis,
} = require(
  "../controllers/weeklyAnalysis.controller"
);

const authMiddleware = require(
  "../middleware/auth.middleware"
);

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  getLatestWeeklyAnalysis
);

router.post(
  "/",
  authMiddleware,
  generateWeeklyAnalysis
);

module.exports = router;