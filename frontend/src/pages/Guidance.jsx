
import { useMemo, useState } from "react";
import "./Guidance.css";

const assessments = [
  { id: 1, name: "HTML & CSS Assessment", category: "Frontend", score: 85, date: "02 Dec 2026", status: "Passed", duration: "35 min", questions: 30, feedback: "Strong understanding of layouts and responsive design. Practise advanced CSS positioning." },
  { id: 2, name: "JavaScript Assessment", category: "Programming", score: 70, date: "05 Dec 2026", status: "Passed", duration: "45 min", questions: 35, feedback: "Good fundamentals. Focus more on asynchronous JavaScript and array methods." },
  { id: 3, name: "Database Management", category: "Database", score: 90, date: "07 Dec 2026", status: "Passed", duration: "30 min", questions: 25, feedback: "Excellent understanding of database concepts and SQL queries." },
  { id: 4, name: "React Development", category: "Frontend", score: 48, date: "09 Dec 2026", status: "Needs Improvement", duration: "40 min", questions: 30, feedback: "Revise component lifecycle, hooks and state management before attempting again." },
  { id: 5, name: "Node.js Fundamentals", category: "Backend", score: 76, date: "10 Dec 2026", status: "Passed", duration: "35 min", questions: 30, feedback: "Good backend fundamentals. Practise API error handling and middleware." },
  { id: 6, name: "Git & GitHub", category: "Tools", score: 0, date: "15 Dec 2026", status: "Upcoming", duration: "30 min", questions: 20, feedback: "Assessment is scheduled. Revise branching, commits and pull requests." },
  { id: 7, name: "Software Testing", category: "Testing", score: 0, date: "18 Dec 2026", status: "Upcoming", duration: "30 min", questions: 20, feedback: "Prepare test cases, test scenarios and basic testing concepts." },
  { id: 8, name: "Communication Skills", category: "Professional", score: 0, date: "20 Dec 2026", status: "Upcoming", duration: "25 min", questions: 15, feedback: "Practise clear communication and structured responses." },
];

const skills = [
  { name: "HTML & CSS", score: 85, color: "#8b5cf6" },
  { name: "JavaScript", score: 70, color: "#3b82f6" },
  { name: "React", score: 48, color: "#06b6d4" },
  { name: "Node.js", score: 76, color: "#22c55e" },
  { name: "Database", score: 90, color: "#f59e0b" },
  { name: "Git & GitHub", score: 65, color: "#ec4899" },
];

const growthGoals = [
  { id: 1, title: "Revise React Hooks", detail: "Complete useState, useEffect and custom hooks practice.", tag: "Frontend", done: false },
  { id: 2, title: "Build a REST API", detail: "Create API routes with Node.js and Express.", tag: "Backend", done: false },
  { id: 3, title: "Practise SQL Queries", detail: "Solve 10 beginner and intermediate SQL problems.", tag: "Database", done: true },
  { id: 4, title: "Update GitHub Profile", detail: "Add project descriptions and organise repositories.", tag: "Career", done: false },
];

const mentorFeedback = [
  { name: "Frontend Mentor", role: "Technical Mentor", date: "09 Dec 2026", initials: "FM", color: "purple", rating: 4, message: "Your HTML and CSS fundamentals are progressing well. Focus on React hooks and component reusability. Try building one complete responsive project." },
  { name: "Backend Mentor", role: "Technical Mentor", date: "07 Dec 2026", initials: "BM", color: "blue", rating: 5, message: "Good database concepts and backend understanding. Continue practising API development and error handling." },
];

const monthlyPerformance = [
  { month: "Jul", score: 42 },
  { month: "Aug", score: 50 },
  { month: "Sep", score: 58 },
  { month: "Oct", score: 63 },
  { month: "Nov", score: 70 },
  { month: "Dec", score: 78 },
];

function Guidance() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [goals, setGoals] = useState(growthGoals);
  const [showAllFeedback, setShowAllFeedback] = useState(false);

  const filteredAssessments = useMemo(() => {
    return assessments.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesTab = activeTab === "All" || item.status === activeTab;

      return matchesSearch && matchesTab;
    });
  }, [search, activeTab]);

  const completedGoals = goals.filter((goal) => goal.done).length;
  const passedCount = assessments.filter((item) => item.status === "Passed").length;
  const completedAssessments = assessments.filter((item) => item.score > 0);
  const averageScore = Math.round(
    completedAssessments.reduce((sum, item) => sum + item.score, 0) /
      (completedAssessments.length || 1)
  );

  const toggleGoal = (id) => {
    setGoals((previous) =>
      previous.map((goal) =>
        goal.id === id ? { ...goal, done: !goal.done } : goal
      )
    );
  };

  const downloadReport = () => {
    const rows = [
      ["Assessment", "Category", "Score", "Date", "Status"],
      ...assessments.map((item) => [
        item.name,
        item.category,
        item.score ? `${item.score}%` : "Not attempted",
        item.date,
        item.status,
      ]),
    ];

    const csv = rows
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "7CodeArena-Performance-Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="gp-page">
      {/* Page Header */}
      <div className="gp-page-header">
        <div>
          <div className="gp-eyebrow">STUDENT DEVELOPMENT CENTER</div>
          <h1>Guidance & Performance</h1>
          <p>Track your progress, understand your strengths and plan your next step.</p>
        </div>

        <button className="gp-report-btn" onClick={downloadReport}>
          <span>↓</span> Download Report
        </button>
      </div>

      {/* Welcome Banner */}
      <section className="gp-welcome">
        <div className="gp-welcome-content">
          <span className="gp-welcome-label">YOUR LEARNING JOURNEY</span>
          <h2>Keep growing, keep achieving!</h2>
          <p>
            Your progress is built one skill, one assessment and one milestone at a time.
          </p>
          <div className="gp-welcome-actions">
            <a href="/practice" className="gp-primary-link">Explore Practice →</a>
            <span className="gp-welcome-note">Your next milestone is waiting.</span>
          </div>
        </div>
        <div className="gp-welcome-art" aria-hidden="true">
          <div className="gp-art-orbit gp-orbit-one"></div>
          <div className="gp-art-orbit gp-orbit-two"></div>
          <div className="gp-art-center">✦</div>
          <span className="gp-art-star star-one">✧</span>
          <span className="gp-art-star star-two">✦</span>
          <span className="gp-art-star star-three">✧</span>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="gp-stats-grid">
        <div className="gp-stat-card">
          <div className="gp-stat-top">
            <span className="gp-stat-icon purple">◈</span>
            <span className="gp-stat-trend">↗ +8%</span>
          </div>
          <h2>78%</h2>
          <p>Overall Performance</p>
          <span className="gp-stat-foot">Your learning performance</span>
        </div>

        <div className="gp-stat-card">
          <div className="gp-stat-top">
            <span className="gp-stat-icon blue">▤</span>
            <span className="gp-stat-neutral">Total records</span>
          </div>
          <h2>08</h2>
          <p>Assessments</p>
          <span className="gp-stat-foot">Across different skill areas</span>
        </div>

        <div className="gp-stat-card">
          <div className="gp-stat-top">
            <span className="gp-stat-icon green">✓</span>
            <span className="gp-stat-trend">On track</span>
          </div>
          <h2>{String(passedCount).padStart(2, "0")}</h2>
          <p>Assessments Passed</p>
          <span className="gp-stat-foot">Successfully completed</span>
        </div>

        <div className="gp-stat-card">
          <div className="gp-stat-top">
            <span className="gp-stat-icon orange">♧</span>
            <span className="gp-stat-neutral">Mentor reviews</span>
          </div>
          <h2>04</h2>
          <p>Mentor Sessions</p>
          <span className="gp-stat-foot">Guidance sessions completed</span>
        </div>
      </section>

      {/* Analytics */}
      <section className="gp-section">
        <div className="gp-section-heading">
          <div>
            <span className="gp-section-kicker">ANALYTICS</span>
            <h2>Performance Overview</h2>
            <p>Understand how your performance is progressing.</p>
          </div>
          <span className="gp-period-label">Last 6 months</span>
        </div>

        <div className="gp-analytics-grid">
          <div className="gp-panel gp-chart-panel">
            <div className="gp-panel-heading">
              <div>
                <h3>Learning Performance</h3>
                <p>Monthly assessment score trend</p>
              </div>
              <span className="gp-chart-value">78%</span>
            </div>

            <div className="gp-chart">
              <div className="gp-chart-grid">
                <span>100</span>
                <span>75</span>
                <span>50</span>
                <span>25</span>
                <span>0</span>
              </div>
              <div className="gp-chart-bars">
                {monthlyPerformance.map((item) => (
                  <div className="gp-chart-column" key={item.month}>
                    <div className="gp-chart-bar-wrap">
                      <span className="gp-chart-tooltip">{item.score}%</span>
                      <div
                        className={`gp-chart-bar ${item.month === "Dec" ? "current" : ""}`}
                        style={{ height: `${item.score}%` }}
                      ></div>
                    </div>
                    <span className="gp-chart-month">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="gp-chart-footer">
              <span><i className="gp-legend-dot"></i> Performance score</span>
              <span>Demo historical data</span>
            </div>
          </div>

          <div className="gp-panel gp-score-panel">
            <div className="gp-panel-heading">
              <div>
                <h3>Assessment Summary</h3>
                <p>Your completed assessment average</p>
              </div>
            </div>

            <div className="gp-score-ring" style={{ "--score": `${averageScore}%` }}>
              <div className="gp-score-ring-inner">
                <strong>{averageScore}%</strong>
                <span>Average score</span>
              </div>
            </div>

            <div className="gp-score-legend">
              <div><span className="gp-legend-dot purple-dot"></span> Passed <strong>{passedCount}</strong></div>
              <div><span className="gp-legend-dot orange-dot"></span> Needs improvement <strong>1</strong></div>
              <div><span className="gp-legend-dot grey-dot"></span> Upcoming <strong>3</strong></div>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Analysis */}
      <section className="gp-section">
        <div className="gp-section-heading">
          <div>
            <span className="gp-section-kicker">SKILL DEVELOPMENT</span>
            <h2>Technical Skill Analysis</h2>
            <p>Review your current skill scores and identify areas to improve.</p>
          </div>
          <span className="gp-period-label">6 skills tracked</span>
        </div>

        <div className="gp-skill-layout">
          <div className="gp-panel gp-skill-panel">
            <div className="gp-panel-heading">
              <div>
                <h3>Skill Performance</h3>
                <p>Based on sample assessment records</p>
              </div>
            </div>

            <div className="gp-skill-list">
              {skills.map((skill) => (
                <div className="gp-skill-row" key={skill.name}>
                  <div className="gp-skill-name">{skill.name}</div>
                  <div className="gp-skill-track">
                    <div
                      className="gp-skill-fill"
                      style={{ width: `${skill.score}%`, background: skill.color }}
                    ></div>
                  </div>
                  <strong>{skill.score}%</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="gp-panel gp-radar-panel">
            <div className="gp-panel-heading">
              <div>
                <h3>Skill Radar</h3>
                <p>Visual skill distribution</p>
              </div>
            </div>

            <div className="gp-radar-wrap">
              <svg viewBox="0 0 300 260" role="img" aria-label="Illustrative skill radar chart">
                <polygon points="150,25 245,94 209,205 91,205 55,94" className="gp-radar-grid" />
                <polygon points="150,55 218,104 192,183 108,183 82,104" className="gp-radar-grid" />
                <polygon points="150,85 190,114 175,161 125,161 110,114" className="gp-radar-grid" />
                <line x1="150" y1="130" x2="150" y2="25" className="gp-radar-line" />
                <line x1="150" y1="130" x2="245" y2="94" className="gp-radar-line" />
                <line x1="150" y1="130" x2="209" y2="205" className="gp-radar-line" />
                <line x1="150" y1="130" x2="91" y2="205" className="gp-radar-line" />
                <line x1="150" y1="130" x2="55" y2="94" className="gp-radar-line" />
                <polygon points="150,41 216,105 178,166 111,179 88,106" className="gp-radar-area" />
                <circle cx="150" cy="41" r="4" className="gp-radar-point" />
                <circle cx="216" cy="105" r="4" className="gp-radar-point" />
                <circle cx="178" cy="166" r="4" className="gp-radar-point" />
                <circle cx="111" cy="179" r="4" className="gp-radar-point" />
                <circle cx="88" cy="106" r="4" className="gp-radar-point" />
                <text x="150" y="14" textAnchor="middle">HTML/CSS</text>
                <text x="260" y="91" textAnchor="start">JS</text>
                <text x="218" y="222" textAnchor="middle">React</text>
                <text x="80" y="222" textAnchor="middle">Node</text>
                <text x="30" y="91" textAnchor="start">DB</text>
              </svg>
            </div>
            <p className="gp-radar-note">Illustrative visual based on selected skill scores.</p>
          </div>
        </div>
      </section>

      {/* AI Insights */}
      <section className="gp-insights">
        <div className="gp-insight-icon">✦</div>
        <div className="gp-insight-content">
          <span className="gp-section-kicker">SMART LEARNING INSIGHTS</span>
          <h2>Your performance insights</h2>
          <p>Suggestions based on the sample assessment scores displayed on this page.</p>

          <div className="gp-insight-items">
            <div>
              <span className="gp-insight-check">✓</span>
              <div><strong>Your strength</strong><p>Database concepts are currently your strongest assessed area.</p></div>
            </div>
            <div>
              <span className="gp-insight-warning">!</span>
              <div><strong>Area to improve</strong><p>Give extra practice time to React concepts and hooks.</p></div>
            </div>
            <div>
              <span className="gp-insight-target">◎</span>
              <div><strong>Recommended next step</strong><p>Build a small React project and revise component state management.</p></div>
            </div>
          </div>
          <span className="gp-demo-disclaimer">Demo insights · Not generated by a live AI service</span>
        </div>
      </section>

      {/* Assessments */}
      <section className="gp-section">
        <div className="gp-section-heading gp-assessment-heading">
          <div>
            <span className="gp-section-kicker">EVALUATION CENTER</span>
            <h2>Assessment Results</h2>
            <p>View your assessment history, scores and feedback.</p>
          </div>
          <span className="gp-total-badge">{filteredAssessments.length} records</span>
        </div>

        <div className="gp-panel gp-assessment-panel">
          <div className="gp-assessment-toolbar">
            <div className="gp-search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search assessments..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <div className="gp-filter-tabs">
              {["All", "Passed", "Needs Improvement", "Upcoming"].map((tab) => (
                <button
                  key={tab}
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="gp-assessment-table-wrap">
            <table className="gp-assessment-table">
              <thead>
                <tr>
                  <th>ASSESSMENT</th>
                  <th>CATEGORY</th>
                  <th>SCORE</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssessments.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="gp-table-title">{item.name}</div>
                      <span className="gp-table-subtitle">{item.questions} questions</span>
                    </td>
                    <td>{item.category}</td>
                    <td>
                      <strong className="gp-table-score">
                        {item.score ? `${item.score}%` : "—"}
                      </strong>
                    </td>
                    <td>{item.date}</td>
                    <td>
                      <span className={`gp-status ${item.status.toLowerCase().replaceAll(" ", "-")}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <button className="gp-view-btn" onClick={() => setSelectedAssessment(item)}>
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredAssessments.length === 0 && (
                  <tr>
                    <td colSpan="6" className="gp-empty-state">
                      No assessments found. Try another search or filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Growth Roadmap */}
      <section className="gp-section">
        <div className="gp-section-heading">
          <div>
            <span className="gp-section-kicker">YOUR NEXT MILESTONES</span>
            <h2>Personal Growth Roadmap</h2>
            <p>Small learning goals to help you move forward.</p>
          </div>
          <span className="gp-period-label">{completedGoals}/{goals.length} completed</span>
        </div>

        <div className="gp-panel gp-roadmap-panel">
          <div className="gp-roadmap-progress">
            <div>
              <strong>Your goal progress</strong>
              <span>{Math.round((completedGoals / goals.length) * 100)}% completed</span>
            </div>
            <div className="gp-roadmap-track">
              <div style={{ width: `${(completedGoals / goals.length) * 100}%` }}></div>
            </div>
          </div>

          <div className="gp-goal-list">
            {goals.map((goal, index) => (
              <div className={`gp-goal-item ${goal.done ? "completed" : ""}`} key={goal.id}>
                <button
                  className="gp-goal-check"
                  onClick={() => toggleGoal(goal.id)}
                  aria-label={goal.done ? "Mark goal incomplete" : "Mark goal complete"}
                >
                  {goal.done ? "✓" : ""}
                </button>
                <div className="gp-goal-number">{String(index + 1).padStart(2, "0")}</div>
                <div className="gp-goal-info">
                  <strong>{goal.title}</strong>
                  <p>{goal.detail}</p>
                </div>
                <span className="gp-goal-tag">{goal.tag}</span>
              </div>
            ))}
          </div>
          <p className="gp-demo-disclaimer">Demo roadmap · Goal changes are stored only during this page session.</p>
        </div>
      </section>

      {/* Mentor Feedback + Upcoming */}
      <section className="gp-bottom-grid">
        <div className="gp-section gp-bottom-section">
          <div className="gp-section-heading">
            <div>
              <span className="gp-section-kicker">MENTOR SUPPORT</span>
              <h2>Mentor Feedback</h2>
              <p>Guidance to help improve your skills.</p>
            </div>
          </div>

          <div className="gp-feedback-list">
            {mentorFeedback.slice(0, showAllFeedback ? mentorFeedback.length : 1).map((mentor) => (
              <div className="gp-panel gp-feedback-card" key={mentor.name}>
                <div className="gp-mentor-header">
                  <div className={`gp-mentor-avatar ${mentor.color}`}>{mentor.initials}</div>
                  <div className="gp-mentor-details">
                    <strong>{mentor.name}</strong>
                    <span>{mentor.role}</span>
                  </div>
                  <span className="gp-feedback-date">{mentor.date}</span>
                </div>
                <div className="gp-mentor-rating">
                  {"★".repeat(mentor.rating)}{"☆".repeat(5 - mentor.rating)}
                </div>
                <p>{mentor.message}</p>
              </div>
            ))}
          </div>

          <button className="gp-text-btn" onClick={() => setShowAllFeedback(!showAllFeedback)}>
            {showAllFeedback ? "Show less ↑" : "View all feedback →"}
          </button>
        </div>

        <div className="gp-section gp-bottom-section">
          <div className="gp-section-heading">
            <div>
              <span className="gp-section-kicker">STAY PREPARED</span>
              <h2>Upcoming Assessments</h2>
              <p>Prepare for your next evaluations.</p>
            </div>
          </div>

          <div className="gp-panel gp-upcoming-panel">
            {assessments.filter((item) => item.status === "Upcoming").map((item, index) => (
              <div className="gp-upcoming-item" key={item.id}>
                <div className="gp-date-box">
                  <strong>{item.date.split(" ")[0]}</strong>
                  <span>{item.date.split(" ")[1].slice(0, 3)}</span>
                </div>
                <div className="gp-upcoming-info">
                  <strong>{item.name}</strong>
                  <span>{item.category} · {item.duration}</span>
                </div>
                <span className="gp-upcoming-number">0{index + 1}</span>
              </div>
            ))}
            <a href="/practice" className="gp-upcoming-link">Prepare in Practice Center →</a>
          </div>
        </div>
      </section>

      {/* Achievement Footer */}
      <section className="gp-achievement-banner">
        <div className="gp-achievement-symbol">🏆</div>
        <div>
          <span className="gp-section-kicker">KEEP THE MOMENTUM</span>
          <h2>Every milestone brings you closer to industry readiness.</h2>
          <p>Continue learning, practise consistently and build your professional portfolio.</p>
        </div>
        <a href="/career" className="gp-achievement-link">Explore Career →</a>
      </section>

      {/* Assessment Details Modal */}
      {selectedAssessment && (
        <div className="gp-modal-overlay" onClick={() => setSelectedAssessment(null)}>
          <div className="gp-modal" onClick={(event) => event.stopPropagation()}>
            <div className="gp-modal-header">
              <div>
                <span className="gp-section-kicker">ASSESSMENT DETAILS</span>
                <h2>{selectedAssessment.name}</h2>
              </div>
              <button className="gp-modal-close" onClick={() => setSelectedAssessment(null)}>×</button>
            </div>

            <div className="gp-modal-stats">
              <div><span>Score</span><strong>{selectedAssessment.score ? `${selectedAssessment.score}%` : "Pending"}</strong></div>
              <div><span>Questions</span><strong>{selectedAssessment.questions}</strong></div>
              <div><span>Duration</span><strong>{selectedAssessment.duration}</strong></div>
            </div>

            <div className="gp-modal-detail-row">
              <span>Category</span><strong>{selectedAssessment.category}</strong>
            </div>
            <div className="gp-modal-detail-row">
              <span>Assessment date</span><strong>{selectedAssessment.date}</strong>
            </div>
            <div className="gp-modal-detail-row">
              <span>Status</span>
              <span className={`gp-status ${selectedAssessment.status.toLowerCase().replaceAll(" ", "-")}`}>
                {selectedAssessment.status}
              </span>
            </div>

            <div className="gp-modal-feedback">
              <strong>Feedback & Recommendation</strong>
              <p>{selectedAssessment.feedback}</p>
            </div>

            <button className="gp-modal-done" onClick={() => setSelectedAssessment(null)}>
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Guidance;
