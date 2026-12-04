const express = require("express");

const {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeUserController,
} = require("../controllers/auth.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

// Register
router.post("/register", registerUserController);

// Login
router.post("/login", loginUserController);

// Logout
router.post("/logout", authMiddleware, logoutUserController);

// Current logged-in user
router.get("/me", authMiddleware, getMeUserController);

module.exports = router;