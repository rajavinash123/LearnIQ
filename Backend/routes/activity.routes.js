const express = require("express");

const {
  createActivity,
  getActivities,
  getActivityById,
  updateActivity,
  deleteActivity,
} = require("../controllers/activity.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

// ==========================================
// CREATE ACTIVITY
// ==========================================

// POST /api/activities
router.post(
  "/",
  authMiddleware,
  createActivity
);

// ==========================================
// GET ALL ACTIVITIES
// ==========================================

// GET /api/activities
router.get(
  "/",
  authMiddleware,
  getActivities
);

// ==========================================
// GET SINGLE ACTIVITY
// ==========================================

// GET /api/activities/:id
router.get(
  "/:id",
  authMiddleware,
  getActivityById
);

// ==========================================
// UPDATE ACTIVITY
// ==========================================

// PUT /api/activities/:id
router.put(
  "/:id",
  authMiddleware,
  updateActivity
);

// ==========================================
// DELETE ACTIVITY
// ==========================================

// DELETE /api/activities/:id
router.delete(
  "/:id",
  authMiddleware,
  deleteActivity
);

module.exports = router;