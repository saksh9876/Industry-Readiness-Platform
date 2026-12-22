
const express = require("express");
const router = express.Router();

const {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Get All Courses - Public
router.get("/", getAllCourses);

// Get Single Course - Public
router.get("/:id", getCourseById);

// Create Course - Admin Only
router.post("/", authMiddleware, adminMiddleware, createCourse);

// Update Course - Admin Only
router.put("/:id", authMiddleware, adminMiddleware, updateCourse);

// Delete Course - Admin Only
router.delete("/:id", authMiddleware, adminMiddleware, deleteCourse);

module.exports = router;
