const express = require("express");

const {
  getProfile,
  updateProfile,
} = require("../controllers/user.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

// ==========================================
// GET PROFILE
// ==========================================

// GET /api/users/profile
//
// Pehle JWT verify hoga
// Fir getProfile controller chalega
router.get(
  "/profile",
  authMiddleware,
  getProfile
);

// ==========================================
// UPDATE PROFILE
// ==========================================

// PUT /api/users/profile
//
// Pehle JWT verify hoga
// Fir updateProfile controller chalega
router.put(
  "/profile",
  authMiddleware,
  updateProfile
);

module.exports = router;