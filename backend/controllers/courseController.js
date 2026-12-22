
const Course = require("../models/Course");

// Get All Courses
const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true });

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch courses",
    });
  }
};

// Get Single Course
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch course",
    });
  }
};

// Create Course
const createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      level,
      durationWeeks,
      thumbnail,
      modules,
    } = req.body;

    if (!title || !description || !category || !durationWeeks) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required course details",
      });
    }

    const course = await Course.create({
      title,
      description,
      category,
      level,
      durationWeeks,
      thumbnail,
      modules,
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });
} catch (error) {
    console.error("Create Course Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create course",
      error: error.message,
    });
  }
};


// Update Course
const updateCourse = async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course: updatedCourse,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update course",
    });
  }
};

// Delete Course
const deleteCourse = async (req, res) => {
  try {
    const deletedCourse = await Course.findByIdAndDelete(
      req.params.id
    );

    if (!deletedCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete course",
    });
  }
};

// Export Controllers
module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
