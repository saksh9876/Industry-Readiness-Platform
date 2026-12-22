
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import "./Practice.css";

const initialAssignments = [
  {
    id: 1,
    title: "Build a Personal Portfolio",
    category: "Web Development",
    difficulty: "Beginner",
    deadline: "2026-12-15",
    status: "Pending",
    description: "Create a responsive personal portfolio website using HTML, CSS and JavaScript.",
    skills: ["HTML", "CSS", "JavaScript"],
    points: 100,
    instructions: [
      "Create a responsive homepage.",
      "Add an About Me section.",
      "Add Projects and Contact sections.",
      "Make the website mobile responsive."
    ]
  },
  {
    id: 2,
    title: "Create REST API",
    category: "Backend Development",
    difficulty: "Intermediate",
    deadline: "2026-12-18",
    status: "In Progress",
    description: "Develop a REST API with CRUD operations and proper error handling.",
    skills: ["Node.js", "Express", "MongoDB"],
    points: 150,
    instructions: [
      "Create API routes.",
      "Implement CRUD operations.",
      "Connect MongoDB.",
      "Test API endpoints."
    ]
  },
  {
    id: 3,
    title: "Database Design Challenge",
    category: "Database",
    difficulty: "Intermediate",
    deadline: "2026-12-20",
    status: "Pending",
    description: "Design a database structure for a student management system.",
    skills: ["MongoDB", "Database Design"],
    points: 120,
    instructions: [
      "Identify database entities.",
      "Create appropriate collections.",
      "Define relationships.",
      "Prepare sample records."
    ]
  },
  {
    id: 4,
    title: "Responsive Landing Page",
    category: "Web Development",
    difficulty: "Beginner",
    deadline: "2026-12-22",
    status: "Reviewed",
    description: "Design and develop a modern responsive landing page.",
    skills: ["HTML", "CSS", "Responsive Design"],
    points: 100,
    instructions: [
      "Create a modern hero section.",
      "Add navigation.",
      "Create feature cards.",
      "Optimize for mobile devices."
    ],
    score: 90,
    feedback: "Excellent layout and responsive design. Keep improving accessibility."
  },
  {
    id: 5,
    title: "Java Programming Challenge",
    category: "Programming",
    difficulty: "Intermediate",
    deadline: "2026-12-25",
    status: "Submitted",
    description: "Solve programming problems using Java and object-oriented concepts.",
    skills: ["Java", "OOP"],
    points: 150,
    instructions: [
      "Use object-oriented programming.",
      "Create reusable methods.",
      "Handle exceptions.",
      "Submit source code."
    ]
  },
  {
    id: 6,
    title: "Software Testing Report",
    category: "Quality Assurance",
    difficulty: "Beginner",
    deadline: "2026-12-28",
    status: "Pending",
    description: "Prepare test cases and a testing report for a sample application.",
    skills: ["Manual Testing", "Test Cases"],
    points: 100,
    instructions: [
      "Identify test scenarios.",
      "Prepare test cases.",
      "Execute sample tests.",
      "Document findings."
    ]
  },
  {
    id: 7,
    title: "UI/UX Dashboard Design",
    category: "UI/UX Design",
    difficulty: "Intermediate",
    deadline: "2027-01-05",
    status: "Pending",
    description: "Design a professional dashboard interface with a consistent design system.",
    skills: ["Figma", "UI Design"],
    points: 120,
    instructions: [
      "Create wireframes.",
      "Define a color system.",
      "Design dashboard components.",
      "Prepare final prototype."
    ]
  },
  {
    id: 8,
    title: "GitHub Project Documentation",
    category: "Documentation",
    difficulty: "Beginner",
    deadline: "2027-01-08",
    status: "Pending",
    description: "Create professional documentation for a software project.",
    skills: ["GitHub", "Markdown"],
    points: 80,
    instructions: [
      "Write a project overview.",
      "Add installation instructions.",
      "Document features.",
      "Add screenshots and usage instructions."
    ]
  }
];

const challenges = [
  {
    title: "Logic Building Challenge",
    category: "Programming",
    difficulty: "Beginner",
    duration: "30 Minutes",
    icon: "🧠"
  },
  {
    title: "Debugging Challenge",
    category: "Problem Solving",
    difficulty: "Intermediate",
    duration: "45 Minutes",
    icon: "🐞"
  },
  {
    title: "Frontend UI Challenge",
    category: "Web Development",
    difficulty: "Intermediate",
    duration: "60 Minutes",
    icon: "🎨"
  }
];

const projects = [
  {
    title: "E-Commerce Website",
    description: "Build an online shopping platform with product listings and cart functionality.",
    icon: "🛒",
    skills: "React • Node.js • MongoDB",
    level: "Intermediate"
  },
  {
    title: "Student Management System",
    description: "Create a system to manage student information and academic records.",
    icon: "🎓",
    skills: "Java • Database • APIs",
    level: "Intermediate"
  },
  {
    title: "Task Management App",
    description: "Develop a task manager with user authentication and task tracking.",
    icon: "📋",
    skills: "React • Express • MongoDB",
    level: "Beginner"
  }
];

function Practice() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("Assignments");

  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionAssignment, setSubmissionAssignment] = useState(null);

  const [submissionType, setSubmissionType] = useState("github");
  const [submissionLink, setSubmissionLink] = useState("");
  const [submissionFile, setSubmissionFile] = useState(null);
  const [submissionNote, setSubmissionNote] = useState("");

  const [submissions, setSubmissions] = useState({});
  const [message, setMessage] = useState("");

  const completed = assignments.filter(
    (item) => item.status === "Reviewed"
  ).length;

  const submitted = assignments.filter(
    (item) => item.status === "Submitted"
  ).length;

  const inProgress = assignments.filter(
    (item) => item.status === "In Progress"
  ).length;

  const pending = assignments.filter(
    (item) => item.status === "Pending"
  ).length;

  const progressPercentage = assignments.length
    ? Math.round((completed / assignments.length) * 100)
    : 0;

  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    setAnimatedProgress(0);

    const target = progressPercentage;
    const steps = 40;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;

      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      setAnimatedProgress(Math.round(current));
    }, 25);

    return () => clearInterval(timer);
  }, [progressPercentage]);

  // Close modal using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedAssignment(null);
        setSubmissionAssignment(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Card movement
  const handleCardMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    if (!centerX || !centerY) return;

    const rotateY = ((x - centerX) / centerX) * 2;
    const rotateX = ((centerY - y) / centerY) * 2;

    card.style.setProperty("--spot-x", `${x}px`);
    card.style.setProperty("--spot-y", `${y}px`);

    card.style.transform = `
      perspective(900px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-3px)
    `;
  };

  const handleCardLeave = (event) => {
    event.currentTarget.style.transform = "";
  };

  // Search and filters
  const filteredAssignments = useMemo(() => {
    return assignments.filter((item) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText) ||
        item.skills.some((skill) =>
          skill.toLowerCase().includes(searchText)
        );

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [assignments, search, statusFilter, categoryFilter]);

  const categories = [
    "All",
    ...new Set(assignments.map((item) => item.category))
  ];

  // Date helpers
  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const getDaysRemaining = (deadline) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(`${deadline}T00:00:00`);

    return Math.ceil(
      (dueDate.getTime() - today.getTime()) / 86400000
    );
  };

  const getDeadlineText = (assignment) => {
    if (assignment.status === "Reviewed") return "✓ Evaluated";
    if (assignment.status === "Submitted") return "✓ Submitted for review";

    const days = getDaysRemaining(assignment.deadline);

    if (days < 0) return `Deadline passed (${Math.abs(days)} days ago)`;
    if (days === 0) return "Due today";

    return `${days} days remaining`;
  };

  // Open submission modal
  const openSubmission = (assignment) => {
    setMessage("");
    setSelectedAssignment(null);
    setSubmissionAssignment(assignment);
    setSubmissionType("github");
    setSubmissionLink("");
    setSubmissionFile(null);
    setSubmissionNote("");
  };

  // Close submission modal
  const closeSubmission = () => {
    setSubmissionAssignment(null);
    setSubmissionLink("");
    setSubmissionFile(null);
    setSubmissionNote("");
    setSubmissionType("github");
  };

  // Submission validation
  const handleSubmission = (event) => {
    event.preventDefault();

    if (!submissionAssignment) return;

    if (
      (submissionType === "github" || submissionType === "live") &&
      !submissionLink.trim()
    ) {
      setMessage("Please enter your project URL.");
      return;
    }

    if (
      (submissionType === "github" || submissionType === "live") &&
      !/^https?:\/\/.+/i.test(submissionLink.trim())
    ) {
      setMessage("Please enter a valid URL starting with https:// or http://.");
      return;
    }

    if (submissionType === "file" && !submissionFile) {
      setMessage("Please select a file before submitting.");
      return;
    }

    const assignmentId = submissionAssignment.id;

    const submissionData = {
      type: submissionType,
      link: submissionLink.trim(),
      fileName: submissionFile?.name || "",
      note: submissionNote.trim(),
      submittedAt: new Date().toISOString()
    };

    setSubmissions((previous) => ({
      ...previous,
      [assignmentId]: submissionData
    }));

    setAssignments((previous) =>
      previous.map((item) =>
        item.id === assignmentId
          ? { ...item, status: "Submitted" }
          : item
      )
    );

    closeSubmission();
    setMessage("🎉 Assignment submitted successfully!");
  };

  const showTask = (assignment) => {
    setMessage("");
    setSubmissionAssignment(null);
    setSelectedAssignment(assignment);
  };

  const openTaskSubmission = () => {
    if (!selectedAssignment) return;

    openSubmission(selectedAssignment);
  };

  const renderModal = () => {
    if (selectedAssignment) {
      const assignment = selectedAssignment;

      return createPortal(
        <div
          className="pd-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedAssignment(null);
            }
          }}
        >
          <div
            className="pd-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pd-task-title"
          >
            <button
              type="button"
              className="pd-close"
              onClick={() => setSelectedAssignment(null)}
              aria-label="Close task details"
            >
              ×
            </button>

            <span className="pd-eyebrow">ASSIGNMENT DETAILS</span>

            <h2 id="pd-task-title">{assignment.title}</h2>
            <p>{assignment.description}</p>

            <div className="pd-modal-meta">
              <span>{assignment.category}</span>
              <span>{assignment.difficulty}</span>
              <span>{assignment.points} Points</span>
              <span>Due: {formatDate(assignment.deadline)}</span>
            </div>

            <h3>Learning Objectives</h3>
            <p>
              Complete this assignment to improve your practical
              development skills and gain hands-on experience.
            </p>

            <h3>Required Skills</h3>
            <div className="pd-assignment-skills">
              {assignment.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <h3>Instructions</h3>

            <ol className="pd-instructions">
              {assignment.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>

            {assignment.feedback && (
              <div className="pd-feedback">
                <strong>Mentor Feedback</strong>
                <p>{assignment.feedback}</p>
                {assignment.score !== undefined && (
                  <strong>Score: {assignment.score}/100</strong>
                )}
              </div>
            )}

            {assignment.status === "Submitted" && (
              <div className="pd-feedback">
                <strong>Submission received</strong>
                <p>Your assignment is waiting for mentor review.</p>
              </div>
            )}

            {assignment.status !== "Submitted" &&
              assignment.status !== "Reviewed" && (
                <button
                  type="button"
                  className="pd-submit-btn pd-modal-submit"
                  onClick={openTaskSubmission}
                >
                  Submit Assignment →
                </button>
              )}
          </div>
        </div>,
        document.body
      );
    }

    if (submissionAssignment) {
      return createPortal(
        <div
          className="pd-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeSubmission();
            }
          }}
        >
          <form
            className="pd-modal"
            onSubmit={handleSubmission}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pd-submission-title"
          >
            <button
              type="button"
              className="pd-close"
              onClick={closeSubmission}
              aria-label="Close submission form"
            >
              ×
            </button>

            <span className="pd-eyebrow">SUBMISSION CENTER</span>

            <h2 id="pd-submission-title">Submit Assignment</h2>
            <p>{submissionAssignment.title}</p>

            <label htmlFor="pd-submission-type">
              Submission Method
            </label>

            <select
              id="pd-submission-type"
              value={submissionType}
              onChange={(event) => {
                setSubmissionType(event.target.value);
                setSubmissionLink("");
                setSubmissionFile(null);
              }}
            >
              <option value="github">GitHub Repository</option>
              <option value="live">Live Project URL</option>
              <option value="file">Upload File</option>
            </select>

            {submissionType === "file" ? (
              <div className="pd-file-input">
                <label htmlFor="pd-project-file">
                  Select your project file
                </label>

                <input
                  id="pd-project-file"
                  type="file"
                  accept=".pdf,.zip,.doc,.docx,.ppt,.pptx"
                  onChange={(event) =>
                    setSubmissionFile(event.target.files?.[0] || null)
                  }
                />

                {submissionFile && (
                  <small>
                    Selected: {submissionFile.name}
                  </small>
                )}
              </div>
            ) : (
              <>
                <label htmlFor="pd-project-url">
                  {submissionType === "github"
                    ? "GitHub Repository URL"
                    : "Live Project URL"}
                </label>

                <input
                  id="pd-project-url"
                  type="url"
                  placeholder="https://github.com/username/project"
                  value={submissionLink}
                  onChange={(event) =>
                    setSubmissionLink(event.target.value)
                  }
                  required
                />
              </>
            )}

            <label htmlFor="pd-submission-note">
              Submission Note
            </label>

            <textarea
              id="pd-submission-note"
              rows="4"
              placeholder="Describe your work, completed features or anything your mentor should know..."
              value={submissionNote}
              onChange={(event) =>
                setSubmissionNote(event.target.value)
              }
            />

            <button
              type="submit"
              className="pd-submit-btn pd-modal-submit"
            >
              Submit Work
            </button>
          </form>
        </div>,
        document.body
      );
    }

    return null;
  };

  return (
    <div className="pd-page">
      {/* Page Heading */}
      <div className="pd-heading">
        <div>
          <span className="pd-eyebrow">
            7 CODE ARENA / TRAINING GROUND
          </span>

          <h1>Practice & Development</h1>

          <p>
            Turn your knowledge into practical skills through real-world tasks.
          </p>
        </div>

        <div className="pd-heading-icon">🚀</div>
      </div>

      {/* Statistics */}
      <div className="pd-stats-grid">
        <div
          className="pd-stat-card pd-interactive-card"
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
        >
          <div className="pd-stat-icon purple">📋</div>
          <div>
            <span>Total Assignments</span>
            <h2>{assignments.length}</h2>
            <small>All assigned tasks</small>
          </div>
        </div>

        <div
          className="pd-stat-card pd-interactive-card"
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
        >
          <div className="pd-stat-icon green">✓</div>
          <div>
            <span>Reviewed</span>
            <h2>{completed}</h2>
            <small>Evaluated assignments</small>
          </div>
        </div>

        <div
          className="pd-stat-card pd-interactive-card"
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
        >
          <div className="pd-stat-icon orange">◷</div>
          <div>
            <span>Pending</span>
            <h2>{pending}</h2>
            <small>{inProgress} in progress</small>
          </div>
        </div>

        <div
          className="pd-stat-card pd-interactive-card"
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
        >
          <div className="pd-stat-icon blue">📤</div>
          <div>
            <span>Submitted</span>
            <h2>{submitted}</h2>
            <small>Waiting for review</small>
          </div>
        </div>
      </div>

      {/* Performance */}
      <div
        className="pd-performance pd-interactive-card"
        onMouseMove={handleCardMove}
        onMouseLeave={handleCardLeave}
      >
        <div>
          <span className="pd-eyebrow">YOUR LEARNING JOURNEY</span>
          <h2>Every step takes you forward.</h2>
          <p>
            Keep practicing, complete your assignments and build
            industry-ready skills.
          </p>
        </div>

        <div className="pd-performance-progress">
          <div
            className="pd-performance-circle"
            style={{ "--progress": `${animatedProgress}%` }}
          >
            <strong>{animatedProgress}%</strong>
          </div>

          <div className="pd-progress-info">
            <strong>Assignment Progress</strong>
            <span>
              {completed} of {assignments.length} reviewed
            </span>
            <small>Keep moving forward!</small>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="pd-tabs">
        {[
          ["Assignments", "📋"],
          ["Coding Challenges", "💻"],
          ["Practical Projects", "🚀"],
          ["Portfolio", "🏆"]
        ].map(([tab, icon]) => (
          <button
            type="button"
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {icon} {tab}
          </button>
        ))}
      </div>

      {/* Assignments */}
      {activeTab === "Assignments" && (
        <div className="pd-panel">
          <div className="pd-section-heading">
            <div>
              <h2>My Assignments</h2>
              <p>Manage your tasks and track your submissions.</p>
            </div>

            <span className="pd-count">
              {filteredAssignments.length} Tasks
            </span>
          </div>

          <div className="pd-filters">
            <input
              type="text"
              placeholder="🔍 Search assignments..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Submitted">Submitted</option>
              <option value="Reviewed">Reviewed</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </option>
              ))}
            </select>
          </div>

          <div className="pd-assignment-list">
            {filteredAssignments.length > 0 ? (
              filteredAssignments.map((assignment) => (
                <div
                  className="pd-assignment-card pd-interactive-card"
                  key={assignment.id}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                >
                  <div className="pd-assignment-main">
                    <div className="pd-assignment-icon">📘</div>

                    <div className="pd-assignment-info">
                      <div className="pd-assignment-title-row">
                        <h3>{assignment.title}</h3>

                        <span
                          className={`pd-status ${assignment.status
                            .toLowerCase()
                            .replace(" ", "-")}`}
                        >
                          {assignment.status}
                        </span>
                      </div>

                      <p>{assignment.description}</p>

                      <div className="pd-assignment-meta">
                        <span>📂 {assignment.category}</span>
                        <span>⚡ {assignment.difficulty}</span>
                        <span>📅 {formatDate(assignment.deadline)}</span>
                        <span>⭐ {assignment.points} Points</span>
                      </div>

                      <div className="pd-assignment-skills">
                        {assignment.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>

                      <small className="pd-deadline">
                        {getDeadlineText(assignment)}
                      </small>
                    </div>
                  </div>

                  <div className="pd-assignment-actions">
                    <button
                      type="button"
                      className="pd-view-btn"
                      onClick={() => showTask(assignment)}
                    >
                      View Task
                    </button>

                    {assignment.status !== "Reviewed" &&
                      assignment.status !== "Submitted" && (
                        <button
                          type="button"
                          className="pd-submit-btn"
                          onClick={() => openSubmission(assignment)}
                        >
                          Submit Work →
                        </button>
                      )}

                    {assignment.status === "Submitted" && (
                      <span className="pd-waiting">
                        Waiting for Review
                      </span>
                    )}

                    {assignment.status === "Reviewed" && (
                      <span className="pd-reviewed">
                        ✓ Reviewed
                      </span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="pd-empty">
                <span>🔍</span>
                <h3>No assignments found</h3>
                <p>Try changing your search or filters.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Coding Challenges */}
      {activeTab === "Coding Challenges" && (
        <div className="pd-panel">
          <div className="pd-section-heading">
            <div>
              <h2>Daily Coding Challenges</h2>
              <p>Improve your problem-solving and coding skills.</p>
            </div>
            <span className="pd-count">Practice Zone</span>
          </div>

          <div className="pd-feature-grid">
            {challenges.map((challenge) => (
              <div
                className="pd-feature-card pd-interactive-card"
                key={challenge.title}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
              >
                <span className="pd-feature-icon">{challenge.icon}</span>
                <span className="pd-feature-tag">{challenge.difficulty}</span>
                <h3>{challenge.title}</h3>
                <p>{challenge.category}</p>
                <div className="pd-feature-meta">
                  ⏱ {challenge.duration}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setMessage(
                      `${challenge.title} challenge module is not connected yet.`
                    )
                  }
                >
                  Start Challenge →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Practical Projects */}
      {activeTab === "Practical Projects" && (
        <div className="pd-panel">
          <div className="pd-section-heading">
            <div>
              <h2>Industry Project Simulator</h2>
              <p>Practice with real-world inspired project scenarios.</p>
            </div>
            <span className="pd-count">Project Lab</span>
          </div>

          <div className="pd-project-grid">
            {projects.map((project) => (
              <div
                className="pd-project-card pd-interactive-card"
                key={project.title}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
              >
                <span className="pd-project-icon">{project.icon}</span>
                <span className="pd-feature-tag">{project.level}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="pd-project-skills">
                  {project.skills}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setMessage(
                      `${project.title} project workspace is not connected yet.`
                    )
                  }
                >
                  Explore Project →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Portfolio */}
      {activeTab === "Portfolio" && (
        <div className="pd-panel">
          <div className="pd-section-heading">
            <div>
              <h2>My Project Portfolio</h2>
              <p>Showcase your completed work and practical experience.</p>
            </div>
            <span className="pd-count">My Work</span>
          </div>

          <div className="pd-portfolio-grid">
            {assignments
              .filter((item) => item.status === "Reviewed")
              .map((item) => (
                <div
                  className="pd-portfolio-card pd-interactive-card"
                  key={item.id}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                >
                  <span>🏆</span>
                  <h3>{item.title}</h3>
                  <p>{item.category}</p>
                  <strong>{item.score ?? "--"} / 100</strong>
                  <small>
                    {item.feedback || "Evaluation completed."}
                  </small>
                </div>
              ))}

            {completed === 0 && (
              <p>No reviewed projects available yet.</p>
            )}
          </div>
        </div>
      )}

      {/* Upcoming Deadlines */}
      <div className="pd-panel">
        <div className="pd-section-heading">
          <div>
            <h2>Upcoming Deadlines</h2>
            <p>Stay organized and complete your tasks on time.</p>
          </div>
          <span>📅</span>
        </div>

        <div className="pd-deadline-list">
          {assignments
            .filter((item) => item.status !== "Reviewed")
            .sort(
              (a, b) =>
                new Date(a.deadline) - new Date(b.deadline)
            )
            .slice(0, 4)
            .map((item) => (
              <div className="pd-deadline-item" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{formatDate(item.deadline)}</span>
                </div>

                <span className="pd-deadline-status">
                  {item.status}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Modals rendered outside the animated page */}
      {renderModal()}

      {/* Toast */}
      {message && (
        <div className="pd-toast" role="status">
          <span>{message}</span>
          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

export default Practice;
