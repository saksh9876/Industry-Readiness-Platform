
const mongoose = require("mongoose");

const skillProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    skill: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Skill",
      required: true,
    },

    completedTopics: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate progress for the same user and skill
skillProgressSchema.index(
  { user: 1, skill: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "SkillProgress",
  skillProgressSchema
);
