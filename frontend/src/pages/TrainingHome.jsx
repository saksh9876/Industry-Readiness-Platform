
import { useNavigate } from "react-router-dom";
import "./TrainingHome.css";

const branches = [
  {
    icon: "📘",
    title: "Core Concepts",
    description: "Build the Basics",
    topics: 8,
    color: "#8b5cf6",
  },
  {
    icon: "⚛️",
    title: "React.js",
    description: "Build Dynamic UIs",
    topics: 8,
    color: "#0ea5e9",
  },
  {
    icon: "⬡",
    title: "Node.js & Express.js",
    description: "Build Powerful APIs",
    topics: 11,
    color: "#16a34a",
  },
  {
    icon: "🌿",
    title: "MongoDB",
    description: "Manage Data",
    topics: 9,
    color: "#22a06b",
  },
  {
    icon: "⚙️",
    title: "DevOps & Deployment",
    description: "Deploy with Confidence",
    topics: 8,
    color: "#f59e0b",
  },
  {
    icon: "🚀",
    title: "Advanced Topics",
    description: "Go Beyond Basics",
    topics: 9,
    color: "#ec4899",
  },
  {
    icon: "👩‍💻",
    title: "Soft Skills & Workflows",
    description: "Grow Professionally",
    topics: 9,
    color: "#6366f1",
  },
];

function TrainingHome() {
  const navigate = useNavigate();

  return (
    <div className="training-home">

      {/* Page Heading */}
      <div className="training-heading">
        <div>
          <span className="training-label">🎓 TRAINING GROUND</span>
          <h1>Build Industry-Ready Skills</h1>
          <p>
            Learn, Practice, Build and become an industry-ready developer.
          </p>
        </div>
      </div>

      {/* MERN Learning Track */}
      <section className="learning-track">
        <div className="track-content">
          <span className="track-label">YOUR LEARNING TRACK</span>
          <h2>⚛️ MERN Stack Developer</h2>
          <p>Master the complete stack — Build, Deploy & Scale.</p>

          <div className="track-details">
            <span>📚 62 Learning Topics</span>
            <span>🌱 7 Skill Branches</span>
          </div>

          <button
            className="primary-button"
            onClick={() => navigate("/skill-tree")}
          >
            Explore Skill Tree →
          </button>
        </div>

        <div className="track-visual">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="mern-symbol">⚛️</div>
        </div>
      </section>

      {/* Skill Branches */}
      <section className="training-section">
        <div className="section-heading">
          <div>
            <h2>MERN Skill Tree</h2>
            <p>Explore all seven branches of your learning journey.</p>
          </div>
          <button
            className="text-button"
            onClick={() => navigate("/skill-tree")}
          >
            View All Topics →
          </button>
        </div>

        <div className="branch-grid">
          {branches.map((branch, index) => (
            <article className="branch-card" key={branch.title}>
              <div
                className="branch-icon"
                style={{
                  backgroundColor: `${branch.color}18`,
                  color: branch.color,
                }}
              >
                {branch.icon}
              </div>

              <span className="branch-number">
                BRANCH 0{index + 1}
              </span>

              <h3>{branch.title}</h3>
              <p>{branch.description}</p>

              <div className="branch-footer">
                <span>{branch.topics} Topics</span>
                <button onClick={() => navigate("/skill-tree")}>
                  Explore →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Learning Journey */}
      <section className="training-section">
        <div className="section-heading">
          <div>
            <h2>Your Learning Journey</h2>
            <p>Follow the complete path towards industry readiness.</p>
          </div>
        </div>

        <div className="journey-grid">
          {[
            {
              icon: "📖",
              title: "Learn",
              description: "Understand concepts and fundamentals.",
              path: "/skill-tree",
            },
            {
              icon: "⌨️",
              title: "Practice",
              description: "Solve coding challenges and tasks.",
              path: "/practice",
            },
            {
              icon: "📝",
              title: "Assess",
              description: "Test your knowledge through MCQs.",
              path: "/assessment/mern",
            },
            {
              icon: "🏗️",
              title: "Build",
              description: "Create practical real-world projects.",
              path: "/projects",
            },
          ].map((item) => (
            <article className="journey-card" key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button onClick={() => navigate(item.path)}>
                Explore →
              </button>
            </article>
          ))}
        </div>
      </section>

      <div className="training-footer">
        <h2>Train Today. Get Industry Ready Tomorrow. 🚀</h2>
        <p>Your journey from beginner to professional developer starts here.</p>
      </div>

    </div>
  );
}

export default TrainingHome;
