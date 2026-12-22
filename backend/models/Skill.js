
const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      enum: ["common", "role-based"],
      required: true,
    },

    role: {
      type: String,
      default: "",
      trim: true,
    },

    icon: {
      type: String,
      default: "📘",
    },

    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },

    modules: [
      {
        title: {
          type: String,
          required: true,
        },

        description: {
          type: String,
          default: "",
        },

        submodules: [
          {
            title: {
              type: String,
              required: true,
            },

            topics: [
              {
                type: String,
                trim: true,
              },
            ],
          },
        ],
      },
    ],

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Skill = mongoose.model("Skill", skillSchema);

module.exports = Skill;
