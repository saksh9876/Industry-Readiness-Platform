
const mongoose = require("mongoose");
const Skill = require("../models/Skill");
const SkillProgress = require("../models/SkillProgress");

// Get saved progress
const getSkillProgress = async (req, res) => {
  try {
    const { skillId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(skillId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid skill ID",
      });
    }

    const progress = await SkillProgress.findOne({
      user: req.user._id,
      skill: skillId,
    });

    return res.status(200).json({
      success: true,
      completedTopics: progress ? progress.completedTopics : [],
    });
  } catch (error) {
    console.error("Get Skill Progress Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch skill progress",
    });
  }
};

// Save or update progress
const updateSkillProgress = async (req, res) => {
  try {
    const { skillId } = req.params;
    const { completedTopics } = req.body;

    if (!mongoose.Types.ObjectId.isValid(skillId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid skill ID",
      });
    }

    if (
      !Array.isArray(completedTopics) ||
      !completedTopics.every((topic) => typeof topic === "string")
    ) {
      return res.status(400).json({
        success: false,
        message: "completedTopics must be an array of strings",
      });
    }

    const skill = await Skill.findById(skillId);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    const validTopics = [];

    (skill.modules || []).forEach((module) => {
      (module.submodules || []).forEach((submodule) => {
        validTopics.push(...(submodule.topics || []));
      });
    });

    const uniqueTopics = [...new Set(completedTopics)];

    const invalidTopics = uniqueTopics.filter(
      (topic) => !validTopics.includes(topic)
    );

    if (invalidTopics.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Some topics do not belong to this skill",
        invalidTopics,
      });
    }

    const progress = await SkillProgress.findOneAndUpdate(
      {
        user: req.user._id,
        skill: skillId,
      },
      {
        $set: {
          completedTopics: uniqueTopics,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Skill progress saved successfully",
      completedTopics: progress.completedTopics,
    });
  } catch (error) {
    console.error("Update Skill Progress Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save skill progress",
    });
  }
};

module.exports = {
  getSkillProgress,
  updateSkillProgress,
};
