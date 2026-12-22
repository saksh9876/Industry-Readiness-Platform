const express = require("express");
const router = express.Router();

const {
  getAllSkills,
  getCommonSkills,
  getAvailableRoles,
  getSkillsByRole,
  getSkillById,
} = require("../controllers/skillController");

router.get("/", getAllSkills);
router.get("/common", getCommonSkills);
router.get("/roles", getAvailableRoles);
router.get("/roles/:roleId", getSkillsByRole);
router.get("/:id", getSkillById);

module.exports = router;
