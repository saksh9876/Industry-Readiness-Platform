
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

/* ==========================================
   COMMON INDUSTRY SKILLS
========================================== */

const commonSkills = [
  { id: 1, title: "Git & GitHub", subtitle: "Version Control & Collaboration", icon: "🔀", progress: 75 },
  { id: 2, title: "Agile & Scrum", subtitle: "Agile Methodology", icon: "🔄", progress: 60 },
  { id: 3, title: "Project Management", subtitle: "Planning & Task Management", icon: "📝", progress: 50 },
  { id: 4, title: "Communication", subtitle: "Professional Communication", icon: "💬", progress: 70 },
  { id: 5, title: "Technical Documentation", subtitle: "Technical Writing", icon: "📄", progress: 35 },
  { id: 6, title: "Testing & Code Review", subtitle: "Quality & Review Practices", icon: "🧪", progress: 65 },
  { id: 7, title: "Security Awareness", subtitle: "Application Security", icon: "🔐", progress: 40 },
  { id: 8, title: "DevOps & Delivery", subtitle: "CI/CD & Deployment", icon: "🚀", progress: 55 },
];

const roleSkills = [
  {
    id: 1,
    title: "MERN Stack Developer",
    subtitle: "MongoDB • Express.js • React.js • Node.js",
    icon: "🚀",
    progress: 0,
    totalAreas: 7,
  },
];

const activities = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 4 },
  { day: "Wed", hours: 3 },
  { day: "Thu", hours: 5 },
  { day: "Fri", hours: 2 },
  { day: "Sat", hours: 6 },
  { day: "Sun", hours: 3 },
];

const performers = [
  { name: "Aarav Sharma", points: 2450, initials: "AS" },
  { name: "Priya Singh", points: 2280, initials: "PS" },
  { name: "Rahul Kumar", points: 2100, initials: "RK" },
];

const dashboardSearchItems = [
  {
    title: "Dashboard",
    description: "Your learning overview",
    path: "/7problem",
  },
  {
    title: "Learning Centre",
    description: "Explore all learning skills",
    path: "/learning",
  },
  {
    title: "Skill Tree",
    description: "Explore your MERN skill tree",
    path: "/skill-tree",
  },
  {
    title: "Career Roadmap",
    description: "View your career journey",
    path: "/career",
  },
  {
    title: "Practice",
    description: "Practice your development skills",
    path: "/practice",
  },
  {
    title: "Guidance",
    description: "Get learning guidance",
    path: "/guidance",
  },
  {
    title: "Certificates",
    description: "View your certificates",
    path: "/certificates",
  },
  ...commonSkills.map((skill) => ({
    title: skill.title,
    description: skill.subtitle,
    path: "/learning",
  })),
  {
    title: "MERN Stack Developer",
    description: "Explore interactive MERN skill tree",
    path: "/skill-tree",
  },
];

const initialNotifications = [
  {
    id: 1,
    icon: "🎓",
    title: "Continue your learning",
    message: "Your learning journey is waiting for you.",
    time: "Today",
    read: false,
  },
  {
    id: 2,
    icon: "📝",
    title: "Assignment reminder",
    message: "Check your pending learning assignments.",
    time: "Yesterday",
    read: false,
  },
  {
    id: 3,
    icon: "🏆",
    title: "Learning milestone",
    message: "You have reached 75% progress in a course.",
    time: "2 days ago",
    read: true,
  },
];

function Dashboard() {
  const navigate = useNavigate();

  const [activePanel, setActivePanel] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState(initialNotifications);

  const headerToolsRef = useRef(null);
  const searchInputRef = useRef(null);

  const today = new Date();

  const currentDay = today.getDate();

  const currentMonth = today
    .toLocaleDateString("en-IN", { month: "long" })
    .toUpperCase();

  const currentYear = today.getFullYear();

  const monthName = today.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredSearchItems = dashboardSearchItems.filter((item) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  });

  /* ==========================================
     CLOSE DROPDOWNS ON OUTSIDE CLICK
  ========================================== */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        headerToolsRef.current &&
        !headerToolsRef.current.contains(event.target)
      ) {
        setActivePanel(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActivePanel(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (activePanel === "search") {
      searchInputRef.current?.focus();
    }
  }, [activePanel]);

  const togglePanel = (panel) => {
    setActivePanel((current) =>
      current === panel ? null : panel
    );
  };

  const openPage = (path) => {
    setActivePanel(null);
    setSearchQuery("");
    navigate(path);
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const markNotificationAsRead = (id) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  return (
    <section className="tg-dashboard">

      {/* ==========================================
          WELCOME SECTION
      ========================================== */}

      <div className="tg-welcome">
        <div className="tg-welcome-content">
          <span className="tg-eyebrow">STUDENT OVERVIEW</span>

          <h1>Welcome back, Sakshi</h1>

          <p>
            Continue your journey from learning skills to becoming
            industry-ready.
          </p>
        </div>

        <div className="tg-welcome-right" ref={headerToolsRef}>
          <div className="tg-header-actions">

            {/* SEARCH */}

            <button
              type="button"
              className={`tg-header-icon-btn ${
                activePanel === "search" ? "active" : ""
              }`}
              aria-label="Search dashboard"
              aria-expanded={activePanel === "search"}
              onClick={() => togglePanel("search")}
            >
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.8" cy="10.8" r="7" />
                <path d="m16 16 5 5" />
              </svg>
            </button>

            {/* NOTIFICATIONS */}

            <button
              type="button"
              className={`tg-header-icon-btn ${
                activePanel === "notifications" ? "active" : ""
              }`}
              aria-label="Notifications"
              aria-expanded={activePanel === "notifications"}
              onClick={() => togglePanel("notifications")}
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
              </svg>

              {unreadCount > 0 && (
                <span className="tg-notification-count">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* PROFILE */}

            <button
              type="button"
              className={`tg-header-profile-btn ${
                activePanel === "profile" ? "active" : ""
              }`}
              aria-label="Open profile menu"
              aria-expanded={activePanel === "profile"}
              onClick={() => togglePanel("profile")}
            >
              <span className="tg-header-avatar">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8.2" r="3.4" fill="currentColor" />
                  <path
                    d="M5.5 19.2c0-3.3 2.9-5.6 6.5-5.6s6.5 2.3 6.5 5.6"
                    fill="currentColor"
                  />
                </svg>
              </span>

              <svg
                className="tg-header-profile-arrow"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path d="m7 10 5 5 5-5" />
              </svg>
            </button>

            {/* CALENDAR */}

            <div className="tg-header-calendar">
              <div className="tg-calendar-icon">
                <svg viewBox="0 0 48 48" fill="none">
                  <rect x="5" y="9" width="38" height="34" rx="5" />
                  <path d="M5 18h38" />
                  <path d="M15 4v10" />
                  <path d="M33 4v10" />
                </svg>

                <strong>{currentDay}</strong>
              </div>

              <div className="tg-calendar-divider" />

              <div className="tg-calendar-details">
                <strong>{currentMonth}</strong>
                <span>{currentYear}</span>
              </div>
            </div>
          </div>

          {/* SEARCH DROPDOWN */}

          {activePanel === "search" && (
            <div className="tg-header-dropdown tg-search-dropdown">
              <div className="tg-dropdown-heading">
                <div>
                  <h3>Search Training Ground</h3>
                  <p>Find pages and learning skills.</p>
                </div>

                <button
                  type="button"
                  className="tg-dropdown-close"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close search"
                >
                  ×
                </button>
              </div>

              <div className="tg-search-input-wrap">
                <span>⌕</span>

                <input
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search skills, pages..."
                  value={searchQuery}
                  onChange={(event) =>
                    setSearchQuery(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      filteredSearchItems.length > 0
                    ) {
                      openPage(filteredSearchItems[0].path);
                    }
                  }}
                />
              </div>

              <div className="tg-search-results">
                {filteredSearchItems.length > 0 ? (
                  filteredSearchItems.slice(0, 7).map((item, index) => (
                    <button
                      type="button"
                      className="tg-search-result"
                      key={`${item.title}-${index}`}
                      onClick={() => openPage(item.path)}
                    >
                      <span className="tg-search-result-icon">↗</span>

                      <span>
                        <strong>{item.title}</strong>
                        <small>{item.description}</small>
                      </span>

                      <span className="tg-search-result-arrow">→</span>
                    </button>
                  ))
                ) : (
                  <div className="tg-search-empty">
                    <span>🔍</span>
                    <p>No matching results found.</p>
                    <small>Try another keyword.</small>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* NOTIFICATIONS DROPDOWN */}

          {activePanel === "notifications" && (
            <div className="tg-header-dropdown tg-notifications-dropdown">
              <div className="tg-dropdown-heading">
                <div>
                  <h3>Notifications</h3>
                  <p>
                    {unreadCount > 0
                      ? `${unreadCount} unread notifications`
                      : "You're all caught up!"}
                  </p>
                </div>

                <button
                  type="button"
                  className="tg-dropdown-close"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close notifications"
                >
                  ×
                </button>
              </div>

              <div className="tg-notification-list">
                {notifications.map((notification) => (
                  <button
                    type="button"
                    className={`tg-notification-item ${
                      notification.read ? "read" : "unread"
                    }`}
                    key={notification.id}
                    onClick={() =>
                      markNotificationAsRead(notification.id)
                    }
                  >
                    <span className="tg-notification-icon">
                      {notification.icon}
                    </span>

                    <span className="tg-notification-text">
                      <strong>{notification.title}</strong>
                      <small>{notification.message}</small>
                      <span className="tg-notification-time">
                        {notification.time}
                      </span>
                    </span>

                    {!notification.read && (
                      <span className="tg-notification-dot" />
                    )}
                  </button>
                ))}
              </div>

              {unreadCount > 0 && (
                <button
                  type="button"
                  className="tg-mark-read-btn"
                  onClick={markAllAsRead}
                >
                  Mark all as read
                </button>
              )}
            </div>
          )}

          {/* PROFILE DROPDOWN */}

          {activePanel === "profile" && (
            <div className="tg-header-dropdown tg-profile-dropdown">
              <div className="tg-profile-summary">
                <span className="tg-profile-large-avatar">S</span>

                <div>
                  <strong>Sakshi</strong>
                  <span>Student Account</span>
                </div>
              </div>

              <div className="tg-profile-divider" />

              <button
                type="button"
                className="tg-profile-menu-item"
                onClick={() => openPage("/career")}
              >
                <span>⚙</span>
                <span>Career Roadmap</span>
                <span className="tg-menu-arrow">→</span>
              </button>

              <button
                type="button"
                className="tg-profile-menu-item"
                onClick={() => openPage("/certificates")}
              >
                <span>✦</span>
                <span>Certificates</span>
                <span className="tg-menu-arrow">→</span>
              </button>

              <div className="tg-profile-footer">
                <span className="tg-profile-status-dot" />
                Learning mode active
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==========================================
          DASHBOARD STATISTICS
      ========================================== */}

      <div className="tg-stats">
        <div className="tg-stat-card">
          <div className="tg-stat-icon purple">◷</div>
          <div>
            <p>Learning Hours</p>
            <h2>42.5 <small>hrs</small></h2>
            <span>Time spent learning</span>
          </div>
        </div>

        <div className="tg-stat-card">
          <div className="tg-stat-icon pink">▣</div>
          <div>
            <p>Course Progress</p>
            <h2>68%</h2>
            <span>Across learning activities</span>
          </div>
        </div>

        <div className="tg-stat-card">
          <div className="tg-stat-icon orange">✓</div>
          <div>
            <p>Assignments</p>
            <h2>12 <small>/ 18</small></h2>
            <span>Completed assignments</span>
          </div>
        </div>

        <div className="tg-stat-card">
          <div className="tg-stat-icon green">✦</div>
          <div>
            <p>Industry Readiness</p>
            <h2>78%</h2>
            <span>Readiness overview</span>
          </div>
        </div>
      </div>

      {/* ==========================================
          MAIN DASHBOARD GRID
      ========================================== */}

      <div className="tg-main-grid">
        <div className="tg-left-column">

          {/* SKILLS DEVELOPMENT */}

          <div className="tg-panel tg-skills-panel">
            <div className="tg-panel-heading">
              <div>
                <h2>Skills Development</h2>
                <p>
                  Build the skills required in real-world IT environments.
                </p>
              </div>
            </div>

            {/* ROLE BASED SKILLS */}

            <div className="tg-skill-section">
              <div className="tg-skill-section-heading role-heading">
                <span>💻</span>

                <div>
                  <h3>Role-Based Industry Skills</h3>
                  <p>
                    Specialized skills based on selected job role
                  </p>
                </div>
              </div>

              <div className="tg-skills-grid">
                {roleSkills.map((skill) => (
                  <div className="tg-skill-card" key={skill.id}>
                    <div className="tg-skill-icon">
                      {skill.icon}
                    </div>

                    <h4>{skill.title}</h4>
                    <p>{skill.subtitle}</p>

                    <div className="tg-skill-progress">
                      <div
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>

                    <span>
                      {skill.totalAreas} Role-Based Skill Areas
                    </span>

                    <button
                      type="button"
                      onClick={() => navigate("/skill-tree")}
                    >
                      Explore Skill →
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* COMMON INDUSTRY SKILLS */}

            <div className="tg-skill-section">
              <div className="tg-skill-section-heading common-heading">
                <span>👥</span>

                <div>
                  <h3>Common Industry Skills</h3>
                  <p>
                    Skills applicable to all IT professionals
                  </p>
                </div>
              </div>

              <div className="tg-skills-grid">
                {commonSkills.slice(0, 3).map((skill) => (
                  <div className="tg-skill-card" key={skill.id}>
                    <div className="tg-skill-icon">
                      {skill.icon}
                    </div>

                    <h4>{skill.title}</h4>
                    <p>{skill.subtitle}</p>

                    <div className="tg-skill-progress">
                      <div
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>

                    <span>{skill.progress}% Completed</span>

                    <button
                      type="button"
                      onClick={() => navigate("/learning")}
                    >
                      Explore Skill →
                    </button>
                  </div>
                ))}
              </div>

              <div className="tg-skill-view-all">
                <span>
                  Showing 3 of {commonSkills.length} skills
                </span>

                <button
                  type="button"
                  className="tg-text-btn"
                  onClick={() => navigate("/learning")}
                >
                  View All {commonSkills.length} Skills →
                </button>
              </div>
            </div>
          </div>

          {/* MONTHLY PROGRESS */}

          <div className="tg-panel">
            <div className="tg-panel-heading">
              <div>
                <h2>Monthly Progress</h2>
                <p>Your learning activity this week.</p>
              </div>

              <span className="tg-month-label">
                {monthName}
              </span>
            </div>

            <div className="tg-chart">
              <div className="tg-chart-y">
                <span>6h</span>
                <span>4h</span>
                <span>2h</span>
                <span>0h</span>
              </div>

              <div className="tg-chart-content">
                <div className="tg-chart-lines">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="tg-chart-bars">
                  {activities.map((item) => (
                    <div
                      className="tg-chart-column"
                      key={item.day}
                    >
                      <div className="tg-chart-bar-wrap">
                        <div
                          className="tg-chart-bar"
                          style={{
                            height: `${(item.hours / 6) * 100}%`,
                          }}
                        />
                      </div>

                      <span>{item.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RECENT ACTIVITIES */}

          <div className="recent-activities">
            <h2>Recent Activities</h2>

            <p className="activity-subtitle">
              Your latest learning updates.
            </p>

            <div className="activity-item">
              <span className="activity-icon">🎓</span>
              <div>
                <h4>Frontend Development</h4>
                <p>Completed a learning lesson</p>
              </div>
              <span className="activity-time">Today</span>
            </div>

            <div className="activity-item">
              <span className="activity-icon">📝</span>
              <div>
                <h4>Assignment Submitted</h4>
                <p>Web Development Assignment</p>
              </div>
              <span className="activity-time">Yesterday</span>
            </div>

            <div className="activity-item">
              <span className="activity-icon">🏆</span>
              <div>
                <h4>Learning Milestone</h4>
                <p>Reached 75% course progress</p>
              </div>
              <span className="activity-time">2 days ago</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}

        <div className="tg-right-column">

          {/* TODAY'S ACTIVITY */}

          <div className="tg-panel">
            <div className="tg-panel-heading">
              <div>
                <h2>Today's Activity</h2>
                <p>Your daily learning goal.</p>
              </div>
            </div>

            <div className="tg-activity-content">
              <div className="tg-activity-circle">
                <div className="tg-activity-inner">
                  <strong>75%</strong>
                  <span>Completed</span>
                </div>
              </div>

              <div className="tg-activity-details">
                <h3>3 / 4 Hours</h3>
                <p>Daily learning target</p>
                <span>Keep going! Almost there.</span>
              </div>
            </div>
          </div>

          {/* TOP PERFORMERS */}

          <div className="tg-panel">
            <div className="tg-panel-heading">
              <div>
                <h2>Top Performers</h2>
                <p>Weekly leaderboard.</p>
              </div>

              <span className="tg-leaderboard-icon">🏆</span>
            </div>

            <div className="tg-performer-list">
              {performers.map((performer, index) => (
                <div
                  className="tg-performer"
                  key={performer.name}
                >
                  <span className="tg-performer-rank">
                    {index + 1}
                  </span>

                  <div className="tg-performer-avatar">
                    {performer.initials}
                  </div>

                  <div className="tg-performer-info">
                    <strong>{performer.name}</strong>
                    <span>{performer.points} XP</span>
                  </div>

                  {index === 0 && (
                    <span className="tg-performer-medal">
                      👑
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;
