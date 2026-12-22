
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllSkills,
  getSkillProgress,
} from "../services/skillService";
import "./SkillTree.css";

// =====================================
// MERN STACK SKILL ROADMAP
// =====================================

const roadmap = [
  {
    id: "core",
    title: "Core Concepts",
    subtitle: "Build the Basics",
    icon: "📘",
    color: "cyan",
    groups: [
      {
        title: "Web Foundations",
        topics: [
          "Web Development Basics",
          "HTML, CSS & JavaScript",
          "HTTP & HTTPS",
        ],
      },
      {
        title: "Architecture",
        topics: [
          "Client-Server Architecture",
          "RESTful Design Principles",
          "Async JavaScript & Event Loop",
        ],
      },
      {
        title: "Data Fundamentals",
        topics: [
          "JSON & Data Handling",
          "Data Modeling & Schema Design",
        ],
      },
    ],
  },
  {
    id: "react",
    title: "React.js",
    subtitle: "Build Dynamic UIs",
    icon: "⚛️",
    color: "blue",
    groups: [
      {
        title: "React Fundamentals",
        topics: ["JSX & Virtual DOM", "Components & Props"],
      },
      {
        title: "State & Hooks",
        topics: [
          "State Management",
          "Hooks: useState & useEffect",
          "Context API",
        ],
      },
      {
        title: "Application Development",
        topics: [
          "React Router",
          "Forms & Validation",
          "Redux Toolkit",
        ],
      },
    ],
  },
  {
    id: "node",
    title: "Node.js & Express.js",
    subtitle: "Build Powerful APIs",
    icon: "⬡",
    color: "purple",
    groups: [
      {
        title: "Node.js Fundamentals",
        topics: [
          "Node.js Runtime & V8 Engine",
          "NPM & Package Management",
          "Async Patterns & Event Loop",
        ],
      },
      {
        title: "Express Framework",
        topics: [
          "HTTP Methods",
          "Middleware Architecture",
          "Routing & Controllers",
          "Request Parsing",
        ],
      },
      {
        title: "Backend Security",
        topics: [
          "Authentication & Authorization",
          "Error Handling",
          "CORS & Security",
          "Rate Limiting",
        ],
      },
    ],
  },
  {
    id: "mongodb",
    title: "MongoDB",
    subtitle: "Manage Data",
    icon: "🌿",
    color: "green",
    groups: [
      {
        title: "Database Fundamentals",
        topics: [
          "NoSQL Fundamentals",
          "BSON & Document Modeling",
          "CRUD Operations",
        ],
      },
      {
        title: "MongoDB Development",
        topics: [
          "Mongoose ODM",
          "Schema Validation",
          "Aggregation Framework",
        ],
      },
      {
        title: "Database Management",
        topics: [
          "Indexing & Performance",
          "Replication & Sharding",
          "MongoDB Atlas & Cloud DB",
        ],
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Deployment",
    subtitle: "Deploy with Confidence",
    icon: "⚙️",
    color: "orange",
    groups: [
      {
        title: "Developer Tools",
        topics: ["Git & GitHub", "TypeScript"],
      },
      {
        title: "Deployment",
        topics: [
          "Docker & Containerization",
          "CI/CD Pipelines",
          "Deployment: Vercel, Render & AWS",
        ],
      },
      {
        title: "Production",
        topics: [
          "Monitoring & Logging",
          "Security Best Practices",
          "Database Migration",
        ],
      },
    ],
  },
  {
    id: "advanced",
    title: "Advanced Topics",
    subtitle: "Go Beyond Basics",
    icon: "🚀",
    color: "indigo",
    groups: [
      {
        title: "Advanced Architecture",
        topics: [
          "Microservices",
          "GraphQL APIs",
          "Server-Side Rendering",
        ],
      },
      {
        title: "Performance",
        topics: [
          "Performance Optimization",
          "Caching Strategies",
          "Scalable Application Design",
        ],
      },
      {
        title: "Quality",
        topics: [
          "Testing & Debugging",
          "API Testing",
          "Code Quality",
        ],
      },
    ],
  },
  {
    id: "soft",
    title: "Soft Skills & Workflows",
    subtitle: "Grow Professionally",
    icon: "👩‍💻",
    color: "pink",
    groups: [
      {
        title: "Professional Skills",
        topics: [
          "Agile & Scrum",
          "Team Collaboration",
          "Communication Skills",
        ],
      },
      {
        title: "Workflows",
        topics: [
          "Problem Solving",
          "Code Review",
          "Technical Documentation",
        ],
      },
      {
        title: "Career Growth",
        topics: [
          "Portfolio Building",
          "Interview Preparation",
          "Professional Development",
        ],
      },
    ],
  },
];

// =====================================
// LEARNING JOURNEY
// =====================================

const workflow = [
  {
    id: "learning",
    icon: "📖",
    title: "Learn",
    description: "Understand concepts and fundamentals.",
    button: "Start Learning",
    color: "blue",
  },
  {
    id: "tasks",
    icon: "⌨️",
    title: "Practice",
    description: "Solve coding challenges and tasks.",
    button: "Try Tasks",
    color: "cyan",
  },
  {
    id: "assessment",
    icon: "📝",
    title: "Assess",
    description: "Test your knowledge through MCQs.",
    button: "Take Assessment",
    color: "green",
  },
  {
    id: "project",
    icon: "🏗️",
    title: "Build",
    description: "Create practical real-world projects.",
    button: "Build Project",
    color: "orange",
  },
];

// =====================================
// HELPER FUNCTIONS
// =====================================

function getSkillList(response) {
  if (Array.isArray(response)) return response;

  return response?.skills || response?.data?.skills || [];
}

function getProgressNumber(response) {
  if (typeof response === "number") {
    return Math.max(0, Math.min(100, response));
  }

  const possibleValues = [
    response?.progress,
    response?.percentage,
    response?.progressPercentage,
    response?.data?.progress,
    response?.data?.percentage,
    response?.data?.progressPercentage,
  ];

  const value = possibleValues.find(
    (item) =>
      typeof item === "number" && Number.isFinite(item)
  );

  if (value !== undefined) {
    return Math.max(0, Math.min(100, value));
  }

  const completed =
    response?.completedTopics || response?.completed || [];

  const total =
    response?.totalTopics || response?.total || 0;

  if (Array.isArray(completed) && total > 0) {
    return Math.round((completed.length / total) * 100);
  }

  return 0;
}

function createTopicSlug(topic) {
  return topic
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// =====================================
// MAIN COMPONENT
// =====================================

export default function SkillTree() {
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState({});
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // =====================================
  // LOAD BACKEND SKILL DATA
  // =====================================

  useEffect(() => {
    let active = true;

    const loadSkillData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllSkills();

        if (!active) return;

        const skillList = getSkillList(response);
        setSkills(skillList);

        const mernSkill = skillList.find((skill) =>
          `${skill?.title || ""} ${skill?.role || ""}`
            .toLowerCase()
            .includes("mern")
        );

        if (mernSkill?._id) {
          try {
            await getSkillProgress(mernSkill._id);
          } catch {
            // Roadmap remains accessible if progress API fails.
          }
        }
      } catch {
        if (active) {
          setError(
            "Backend skill data is unavailable. You can still explore the MERN learning roadmap."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadSkillData();

    return () => {
      active = false;
    };
  }, []);

  // =====================================
  // FIND MERN SKILL
  // =====================================

  const mernSkill = useMemo(() => {
    return skills.find((skill) =>
      `${skill?.title || ""} ${skill?.role || ""}`
        .toLowerCase()
        .includes("mern")
    );
  }, [skills]);

  // =====================================
  // TOTAL TOPICS
  // =====================================

  const totalTopics = roadmap.reduce(
    (total, branch) =>
      total +
      branch.groups.reduce(
        (sum, group) => sum + group.topics.length,
        0
      ),
    0
  );

  // =====================================
  // SEARCH FILTER
  // =====================================

  const filteredRoadmap = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return roadmap;

    return roadmap
      .map((branch) => ({
        ...branch,
        groups: branch.groups
          .map((group) => ({
            ...group,
            topics: group.topics.filter(
              (topic) =>
                topic.toLowerCase().includes(value) ||
                group.title.toLowerCase().includes(value) ||
                branch.title.toLowerCase().includes(value)
            ),
          }))
          .filter((group) => group.topics.length > 0),
      }))
      .filter((branch) => branch.groups.length > 0);
  }, [search]);

  // =====================================
  // OPEN TOPIC IN LEARNING CENTRE
  // =====================================

  const openTopic = (topic, branch, group) => {
    const topicSlug = createTopicSlug(topic);

    navigate(`/topic/${topicSlug}`, {
      state: {
        topic,
        branch,
        group,
      },
    });
  };

  // =====================================
  // WORKFLOW NAVIGATION
  // =====================================

  const openWorkflow = (step) => {
    if (step === "learning") {
      navigate("/learning", {
        state: {
          skillId: mernSkill?._id || null,
          skillTitle:
            mernSkill?.title || "MERN Stack Development",
          skill: mernSkill || null,
        },
      });
    }

    if (step === "tasks") {
      navigate("/practice");
    }

    if (step === "assessment") {
      navigate("/practice", {
        state: {
          openAssessment: true,
        },
      });
    }

    if (step === "project") {
      navigate("/career", {
        state: {
          section: "projects",
        },
      });
    }
  };

  // =====================================
  // EXPAND / COLLAPSE GROUP
  // =====================================

  const toggleGroup = (key) => {
    setExpandedGroups((previous) => ({
      ...previous,
      [key]: previous[key] === false,
    }));
  };

  // =====================================
  // EXPAND ALL / COLLAPSE ALL
  // =====================================

  const expandAll = () => {
    setExpandedGroups({});
  };

  const collapseAll = () => {
    const collapsed = {};

    roadmap.forEach((branch) => {
      branch.groups.forEach((group, index) => {
        collapsed[`${branch.id}-${index}`] = false;
      });
    });

    setExpandedGroups(collapsed);
  };

  // =====================================
  // UI
  // =====================================

  return (
    <main className="tg-skill-page">
      <div className="tg-skill-bg-glow tg-glow-one" />
      <div className="tg-skill-bg-glow tg-glow-two" />

      {/* PAGE HEADING */}

      <section className="tg-page-heading">
        <div className="tg-heading-line" />

        <div className="tg-heading-box">
          <div className="tg-heading-icon">🎓</div>

          <div>
            <h1>Training Ground</h1>
            <p>
              Build Industry-Ready Skills with Hands-On Learning
            </p>
          </div>
        </div>

        <div className="tg-heading-line" />
      </section>

      {/* LEARNING TRACK */}

      <section className="tg-track-section">
        <div className="tg-track-label">
          <span>◎</span>
          Your Learning Track:
        </div>

        <div className="tg-track-options">
          <div className="tg-track active">
            <span>⚛️</span>
            MERN Stack
          </div>
        </div>
      </section>

      {/* MERN TRACK CARD */}

      <section className="tg-main-track-card">
        <div className="tg-stack-icons">
          <span className="mongo-icon">🌿</span>
          <span className="react-icon">⚛️</span>
          <span className="express-icon">ex</span>
          <span className="node-icon">⬡</span>
        </div>

        <div className="tg-main-track-info">
          <h2>MERN Stack Developer</h2>

          <p>
            Master the complete stack — Build, Deploy & Scale
          </p>

          <small>
            Explore the complete MERN Stack learning roadmap.
          </small>
        </div>
      </section>

      <div className="tg-tree-stem" />

      {/* SKILL TREE */}

      <section className="tg-tree-section">
        <div className="tg-tree-toolbar">
          <div>
            <h2>MERN Skill Tree</h2>

            <p>
              Explore each branch and open a topic to start learning.
            </p>
          </div>

          <div className="tg-tree-search">
            <span>⌕</span>

            <input
              type="search"
              placeholder="Search skills or topics..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* EXPAND / COLLAPSE BUTTONS */}

        <div className="tg-tree-controls">
          <button
            type="button"
            className="tg-control-btn expand-btn"
            onClick={expandAll}
          >
            <span className="control-icon">＋</span>
            <span>Expand All</span>
          </button>

          <button
            type="button"
            className="tg-control-btn collapse-btn"
            onClick={collapseAll}
          >
            <span className="control-icon">−</span>
            <span>Collapse All</span>
          </button>
        </div>

        {error && (
          <div className="tg-error-message">
            {error}
          </div>
        )}

        {loading && (
          <div className="tg-loading-message">
            Loading your learning roadmap...
          </div>
        )}

        {/* BRANCHES */}

        <div className="tg-branches">
          {filteredRoadmap.map((branch, branchIndex) => {
            const branchTopicCount = branch.groups.reduce(
              (sum, group) => sum + group.topics.length,
              0
            );

            return (
              <article
                className={`tg-branch tg-${branch.color}`}
                key={branch.id}
              >
                <div className="tg-branch-connector" />

                <div className="tg-branch-card">
                  <span className="tg-branch-number">
                    BRANCH {String(branchIndex + 1).padStart(2, "0")}
                  </span>

                  <div className="tg-branch-icon">
                    {branch.icon}
                  </div>

                  <h3>{branch.title}</h3>

                  <p>{branch.subtitle}</p>

                  <span className="tg-branch-count">
                    {branchTopicCount} Topics
                  </span>
                </div>

                <div className="tg-branch-groups">
                  {branch.groups.map((group, groupIndex) => {
                    const key = `${branch.id}-${groupIndex}`;
                    const isExpanded =
                      expandedGroups[key] !== false;

                    return (
                      <div
                        className="tg-topic-group"
                        key={key}
                      >
                        <button
                          type="button"
                          className="tg-group-heading"
                          onClick={() => toggleGroup(key)}
                          aria-expanded={isExpanded}
                        >
                          <span className="tg-group-dot" />

                          <span>{group.title}</span>

                          <span className="tg-group-count">
                            {group.topics.length}
                          </span>

                          <span className="tg-group-arrow">
                            {isExpanded ? "⌄" : "›"}
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="tg-topic-list">
                            {group.topics.map((topic) => (
                              <button
                                type="button"
                                className="tg-topic"
                                key={topic}
                                onClick={() =>
                                  openTopic(
                                    topic,
                                    branch.title,
                                    group.title
                                  )
                                }
                                title={`Learn ${topic}`}
                              >
                                <span className="tg-topic-play">
                                  ▶
                                </span>

                                <span className="tg-topic-name">
                                  {topic}
                                </span>

                                <span className="tg-topic-arrow">
                                  →
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        {!filteredRoadmap.length && (
          <div className="tg-no-results">
            <span>🔍</span>
            <h3>No matching topics found</h3>
            <p>Try searching with another keyword.</p>

            <button
              type="button"
              onClick={() => setSearch("")}
            >
              Clear Search
            </button>
          </div>
        )}
      </section>

      {/* LEARNING JOURNEY */}

      <section className="tg-workflow-section">
        <div className="tg-workflow-heading">
          <span>YOUR DEVELOPMENT PATH</span>

          <h2>Your Learning Journey</h2>

          <p>
            Follow the complete path towards industry readiness.
          </p>
        </div>

        <div className="tg-workflow">
          {workflow.map((step, index) => (
            <div
              className="tg-workflow-item"
              key={step.id}
            >
              <article
                className={`tg-workflow-card tg-work-${step.color}`}
              >
                <div className="tg-workflow-icon">
                  {step.icon}
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <button
                  type="button"
                  onClick={() => openWorkflow(step.id)}
                >
                  {step.button}
                  <span> →</span>
                </button>
              </article>

              {index !== workflow.length - 1 && (
                <div className="tg-workflow-arrow">
                  ➜
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}

      <footer className="tg-skill-footer">
        <div>📊 Skill Progress Tracking</div>
        <i />

        <div>🏅 Industry-Ready Certificate</div>
        <i />

        <div>🏆 Leaderboard</div>
        <i />

        <div>⭐ Personalized Recommendations</div>

        <strong>
          Train Today. Get Industry Ready Tomorrow. 🚀
        </strong>
      </footer>
    </main>
  );
}
