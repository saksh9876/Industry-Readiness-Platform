
const Skill = require("../models/Skill");

// Get All Published Skills
const getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.find({ isPublished: true });

    res.status(200).json({
      success: true,
      count: skills.length,
      skills,
    });
  } catch (error) {
    console.error("Get Skills Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch skills",
    });
  }
};

// Get Common Skills
const getCommonSkills = async (req, res) => {
  try {
    const skills = await Skill.find({
      category: "common",
      isPublished: true,
    });

    res.status(200).json({
      success: true,
      count: skills.length,
      skills,
    });
  } catch (error) {
    console.error("Get Common Skills Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch common skills",
    });
  }
};

// Get Available Roles
const getAvailableRoles = async (req, res) => {
  try {
    const roles = await Skill.distinct("role", {
      category: "role-based",
      isPublished: true,
      role: { $ne: "" },
    });

    res.status(200).json({
      success: true,
      count: roles.length,
      roles,
    });
  } catch (error) {
    console.error("Get Roles Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch roles",
    });
  }
};

// Get Skills By Role
const getSkillsByRole = async (req, res) => {
  try {
    const skills = await Skill.find({
      category: "role-based",
      role: {
        $regex: `^${req.params.roleId}$`,
        $options: "i",
      },
      isPublished: true,
    });

    res.status(200).json({
      success: true,
      count: skills.length,
      skills,
    });
  } catch (error) {
    console.error("Get Role Skills Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch role skills",
    });
  }
};

// Get Single Skill
const getSkillById = async (req, res) => {
  try {
    const skill = await Skill.findOne({
      _id: req.params.id,
      isPublished: true,
    });

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    res.status(200).json({
      success: true,
      skill,
    });
  } catch (error) {
    console.error("Get Skill Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch skill",
    });
  }
};

module.exports = {
  getAllSkills,
  getCommonSkills,
  getAvailableRoles,
  getSkillsByRole,
  getSkillById,
};
