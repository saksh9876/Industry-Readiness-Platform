
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getUserProfile } = require("../controllers/userController");

// Protected user profile route
router.get("/profile", authMiddleware, getUserProfile);

module.exports = router;
