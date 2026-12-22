
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const courseRoutes = require("./routes/courseRoutes");
const skillRoutes = require("./routes/skillRoutes");
const skillProgressRoutes = require("./routes/skillProgressRoutes");

const app = express();

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// Home API
// ===============================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "7 Code Arena Industry Readiness Platform API is running!",
  });
});

// ===============================
// API Routes
// ===============================

// Authentication
app.use("/api/auth", authRoutes);

// Users
app.use("/api/users", userRoutes);

// Courses
app.use("/api/courses", courseRoutes);

// Skills
app.use("/api/skills", skillRoutes);

// Skill Progress
app.use("/api/skill-progress", skillProgressRoutes);

// ===============================
// Server Configuration
// ===============================
const PORT = process.env.PORT || 5000;

// ===============================
// Start Server
// ===============================
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
