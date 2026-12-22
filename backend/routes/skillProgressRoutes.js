
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getSkillProgress,
  updateSkillProgress,
} = require("../controllers/skillProgressController");

// Get saved progress
router.get("/:skillId", authMiddleware, getSkillProgress);

// Save updated progress
router.put("/:skillId", authMiddleware, updateSkillProgress);

module.exports = router;
