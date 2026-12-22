
const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = require("../config/db");
const Skill = require("../models/Skill");

const skills = [
  // ================= COMMON SKILLS =================
  {
    title: "Git & GitHub",
    description: "Learn version control and collaborative development.",
    category: "common",
    icon: "git-branch",
    level: "beginner",
    modules: [
      {
        title: "Git Fundamentals",
        description: "Understand version control.",
        submodules: [
          {
            title: "Getting Started",
            topics: ["What is Git?", "Git installation", "Git configuration"],
          },
          {
            title: "Basic Commands",
            topics: ["git init", "git add", "git commit", "git status"],
          },
        ],
      },
      {
        title: "GitHub Collaboration",
        description: "Work with remote repositories.",
        submodules: [
          {
            title: "Repositories",
            topics: ["Create repository", "Push code", "Pull code"],
          },
          {
            title: "Collaboration",
            topics: ["Branches", "Pull requests", "Merge conflicts"],
          },
        ],
      },
    ],
  },
  {
    title: "Communication Skills",
    description: "Improve professional communication.",
    category: "common",
    icon: "message-circle",
    level: "beginner",
    modules: [
      {
        title: "Verbal Communication",
        submodules: [
          {
            title: "Speaking Skills",
            topics: ["Clear speaking", "Active listening", "Group discussion"],
          },
        ],
      },
      {
        title: "Written Communication",
        submodules: [
          {
            title: "Professional Writing",
            topics: ["Email writing", "Technical writing", "Documentation"],
          },
        ],
      },
    ],
  },
  {
    title: "Agile & Scrum",
    description: "Understand modern software development practices.",
    category: "common",
    icon: "refresh-cw",
    level: "intermediate",
    modules: [
      {
        title: "Agile Fundamentals",
        submodules: [
          {
            title: "Agile Concepts",
            topics: ["Agile principles", "Agile values", "Iterative development"],
          },
        ],
      },
      {
        title: "Scrum Framework",
        submodules: [
          {
            title: "Scrum Practices",
            topics: ["Sprint planning", "Daily standup", "Sprint review"],
          },
        ],
      },
    ],
  },
  {
    title: "Problem Solving",
    description: "Develop analytical and logical thinking.",
    category: "common",
    icon: "brain",
    level: "beginner",
    modules: [
      {
        title: "Logical Thinking",
        submodules: [
          {
            title: "Problem Analysis",
            topics: ["Identify problems", "Break down problems", "Find solutions"],
          },
        ],
      },
      {
        title: "Programming Logic",
        submodules: [
          {
            title: "Logic Building",
            topics: ["Algorithms", "Flowcharts", "Pseudocode"],
          },
        ],
      },
    ],
  },
  {
    title: "Project Management",
    description: "Learn project planning and task management.",
    category: "common",
    icon: "clipboard-list",
    level: "intermediate",
    modules: [
      {
        title: "Project Planning",
        submodules: [
          {
            title: "Planning Basics",
            topics: ["Project scope", "Task planning", "Time management"],
          },
        ],
      },
      {
        title: "Project Tracking",
        submodules: [
          {
            title: "Tracking Progress",
            topics: ["Milestones", "Task tracking", "Project reporting"],
          },
        ],
      },
    ],
  },

  // ================= ROLE-BASED SKILLS =================
  {
    title: "MERN Stack Development",
    description: "Build full-stack applications using MongoDB, Express, React and Node.js.",
    category: "role-based",
    role: "MERN Stack Developer",
    icon: "code",
    level: "intermediate",
    modules: [
      {
        title: "Frontend Development",
        submodules: [
          {
            title: "React Fundamentals",
            topics: ["Components", "Props", "State", "Hooks"],
          },
          {
            title: "Advanced React",
            topics: ["React Router", "Context API", "API Integration"],
          },
        ],
      },
      {
        title: "Backend Development",
        submodules: [
          {
            title: "Node.js & Express",
            topics: ["Node.js basics", "Express routing", "Middleware"],
          },
          {
            title: "REST APIs",
            topics: ["HTTP methods", "Request and response", "API testing"],
          },
        ],
      },
      {
        title: "Database",
        submodules: [
          {
            title: "MongoDB",
            topics: ["Collections", "Documents", "CRUD operations", "Mongoose"],
          },
        ],
      },
    ],
  },
  {
    title: "Java Backend Development",
    description: "Develop backend applications using Java.",
    category: "role-based",
    role: "Java Backend Developer",
    icon: "coffee",
    level: "intermediate",
    modules: [
      {
        title: "Java Fundamentals",
        submodules: [
          {
            title: "Core Java",
            topics: ["Variables", "Data types", "OOP concepts", "Collections"],
          },
        ],
      },
      {
        title: "Backend Framework",
        submodules: [
          {
            title: "Spring Boot",
            topics: ["Spring basics", "REST controllers", "Dependency injection"],
          },
        ],
      },
      {
        title: "Database Integration",
        submodules: [
          {
            title: "SQL & JDBC",
            topics: ["SQL queries", "JDBC", "Database connectivity"],
          },
        ],
      },
    ],
  },
  {
    title: "Python Development",
    description: "Build applications and automation tools using Python.",
    category: "role-based",
    role: "Python Developer",
    icon: "code",
    level: "beginner",
    modules: [
      {
        title: "Python Fundamentals",
        submodules: [
          {
            title: "Python Basics",
            topics: ["Variables", "Data types", "Loops", "Functions"],
          },
        ],
      },
      {
        title: "Advanced Python",
        submodules: [
          {
            title: "Programming Concepts",
            topics: ["OOP", "Exception handling", "File handling"],
          },
        ],
      },
      {
        title: "Database & APIs",
        submodules: [
          {
            title: "Integration",
            topics: ["SQLite", "REST APIs", "JSON handling"],
          },
        ],
      },
    ],
  },
  {
    title: "Frontend Development",
    description: "Create responsive and interactive web interfaces.",
    category: "role-based",
    role: "Frontend Developer",
    icon: "monitor",
    level: "beginner",
    modules: [
      {
        title: "Web Fundamentals",
        submodules: [
          {
            title: "HTML & CSS",
            topics: ["HTML structure", "CSS selectors", "Flexbox", "Grid"],
          },
        ],
      },
      {
        title: "JavaScript",
        submodules: [
          {
            title: "JavaScript Basics",
            topics: ["Variables", "Functions", "DOM", "ES6"],
          },
        ],
      },
      {
        title: "React Development",
        submodules: [
          {
            title: "React Basics",
            topics: ["JSX", "Components", "Props", "Hooks"],
          },
        ],
      },
    ],
  },
];

// Add or update sample skills without deleting existing records.
const seedSkills = async () => {
  try {
    await connectDB();

    let added = 0;
    let updated = 0;

    for (const skillData of skills) {
      const filter = {
        title: skillData.title,
        category: skillData.category,
        role: skillData.role || "",
      };

      const result = await Skill.updateOne(
        filter,
        { $set: { ...skillData, isPublished: true } },
        { upsert: true }
      );

      if (result.upsertedCount > 0) {
        added++;
      } else if (result.modifiedCount > 0) {
        updated++;
      }
    }

    console.log("Skill seeding completed!");
    console.log("Added:", added);
    console.log("Updated:", updated);
    console.log("Total sample skills:", skills.length);
  } catch (error) {
    console.error("Skill seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedSkills();
