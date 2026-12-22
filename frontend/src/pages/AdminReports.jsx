
import React, { useEffect, useState } from "react";
import "./AdminReports.css";

const initialStats = [
  { label: "Total Students", value: 120, icon: "♙", change: "+12.5%", color: "lavender" },
  { label: "Active Courses", value: 12, icon: "▤", change: "+2 new", color: "peach" },
  { label: "Completed Projects", value: 45, icon: "⌘", change: "+8 this month", color: "mint" },
  { label: "Average Progress", value: 72, suffix: "%", icon: "◉", change: "+6.2%", color: "blue" },
];

const weeklyData = [
  { day: "Mon", students: 42, projects: 22 },
  { day: "Tue", students: 58, projects: 36 },
  { day: "Wed", students: 48, projects: 29 },
  { day: "Thu", students: 78, projects: 52 },
  { day: "Fri", students: 65, projects: 43 },
  { day: "Sat", students: 92, projects: 64 },
  { day: "Sun", students: 70, projects: 48 },
];

const courseData = [
  { name: "Frontend Development", category: "Development", students: 42, progress: 82 },
  { name: "Backend Development", category: "Development", students: 35, progress: 68 },
  { name: "Full Stack Development", category: "Development", students: 28, progress: 74 },
  { name: "Database Management", category: "Database", students: 15, progress: 52 },
];

const overviewData = [
  { label: "Student engagement", value: 86 },
  { label: "Course completion", value: 72 },
  { label: "Project submissions", value: 78 },
  { label: "Assessment performance", value: 68 },
];

function AnimatedNumber({ value, suffix = "" }) {
  const [number, setNumber] = useState(0);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const duration = 1400;

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setNumber(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(update);
      }
    };

    frame = requestAnimationFrame(update);

    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{number}{suffix}</>;
}

function ProgressBar({ value }) {
  return (
    <div
      className="lux-progress-track"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <span style={{ "--progress": `${value}%` }} />
    </div>
  );
}

// Mouse-follow 3D movement
function handleTilt(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateY = ((x - centerX) / centerX) * 5;
  const rotateX = ((centerY - y) / centerY) * 5;

  card.style.setProperty("--rotate-x", `${rotateX}deg`);
  card.style.setProperty("--rotate-y", `${rotateY}deg`);
  card.style.setProperty("--mouse-x", `${x}px`);
  card.style.setProperty("--mouse-y", `${y}px`);
}

function resetTilt(event) {
  const card = event.currentTarget;

  card.style.setProperty("--rotate-x", "0deg");
  card.style.setProperty("--rotate-y", "0deg");
}

// Magnetic button movement
function handleMagneticMove(event) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();

  const x = event.clientX - rect.left - rect.width / 2;
  const y = event.clientY - rect.top - rect.height / 2;

  button.style.setProperty("--mag-x", `${x * 0.12}px`);
  button.style.setProperty("--mag-y", `${y * 0.12}px`);
}

function resetMagnetic(event) {
  event.currentTarget.style.setProperty("--mag-x", "0px");
  event.currentTarget.style.setProperty("--mag-y", "0px");
}

function MagneticButton({ children, className = "", ...props }) {
  return (
    <button
      className={`lux-magnetic ${className}`}
      onMouseMove={handleMagneticMove}
      onMouseLeave={resetMagnetic}
      {...props}
    >
      {children}
    </button>
  );
}

function InteractiveCard({ children, className = "", ...props }) {
  return (
    <article
      className={`lux-interactive-card ${className}`}
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
      {...props}
    >
      {children}
    </article>
  );
}

export default function AdminReports() {
  const [period, setPeriod] = useState("7 days");
  const [activeTab, setActiveTab] = useState("Overview");
  const [search, setSearch] = useState("");

  const filteredCourses = courseData.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="dashboard-content lux-reports">

      {/* HEADER */}
      <header className="lux-header lux-reveal">
        <div>
          <span className="lux-overline">7 CODE ARENA / ANALYTICS</span>
          <h1>Reports <span>& Insights.</span></h1>
          <p>A clear view of your platform's performance.</p>
        </div>

        <div className="lux-header-right">
          <span className="lux-status-dot" />
          <span>Analytics overview</span>
        </div>
      </header>

      {/* INTRO */}
      <section
        className="lux-intro lux-reveal"
        onMouseMove={handleTilt}
        onMouseLeave={resetTilt}
      >
        <div className="lux-intro-content">
          <span className="lux-overline">YOUR PLATFORM AT A GLANCE</span>
          <h2>
            Small steps.
            <br />
            <span>Meaningful progress.</span>
          </h2>
          <p>
            Monitor student engagement, learning progress and project
            achievements from one place.
          </p>
        </div>

        <div className="lux-intro-visual" aria-hidden="true">
          <div className="lux-visual-orbit orbit-one">
            <span />
          </div>
          <div className="lux-visual-orbit orbit-two">
            <span />
          </div>
          <div className="lux-visual-orbit orbit-three" />
          <div className="lux-visual-core">✦</div>
          <span className="lux-visual-spark spark-one">✧</span>
          <span className="lux-visual-spark spark-two">✦</span>
        </div>
      </section>

      {/* STATISTICS */}
      <section className="lux-stats">
        {initialStats.map((item, index) => (
          <InteractiveCard
            className={`lux-stat-card ${item.color} lux-reveal`}
            style={{ "--delay": `${index * 100}ms` }}
            key={item.label}
          >
            <div className="lux-stat-heading">
              <span>{item.label}</span>
              <div className="lux-stat-icon">{item.icon}</div>
            </div>

            <div className="lux-stat-value">
              <AnimatedNumber value={item.value} suffix={item.suffix} />
            </div>

            <div className="lux-stat-bottom">
              <span className="lux-change">{item.change}</span>
              <span className="lux-stat-caption">vs previous period</span>
            </div>

            <div className="lux-stat-decoration" />
          </InteractiveCard>
        ))}
      </section>

      {/* ACTIVITY HEADING */}
      <section className="lux-section-heading lux-reveal">
        <div>
          <span className="lux-overline">PLATFORM PERFORMANCE</span>
          <h2>Activity overview</h2>
        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          aria-label="Select report period"
        >
          <option value="7 days">Last 7 days</option>
          <option value="30 days">Last 30 days</option>
          <option value="3 months">Last 3 months</option>
          <option value="12 months">Last 12 months</option>
        </select>
      </section>

      {/* ANALYTICS */}
      <section className="lux-analytics-grid">

        {/* ACTIVITY CHART */}
        <InteractiveCard className="lux-card lux-activity lux-reveal">
          <div className="lux-card-heading">
            <div>
              <h3>Learning activity</h3>
              <p>Students and project activity</p>
            </div>
            <span className="lux-card-menu">•••</span>
          </div>

          <div className="lux-chart-legend">
            <span><i className="legend-student" /> Students</span>
            <span><i className="legend-project" /> Projects</span>
          </div>

          <div className="lux-chart">
            <div className="lux-y-labels">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            <div className="lux-chart-area">
              <div className="lux-chart-guides">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>

              {weeklyData.map((item, index) => (
                <div className="lux-chart-column" key={item.day}>
                  <div className="lux-bars">
                    <span
                      className="lux-bar student-bar"
                      style={{
                        "--bar-height": `${item.students}%`,
                        "--delay": `${index * 90}ms`,
                      }}
                      data-tooltip={`${item.students} students`}
                      tabIndex="0"
                      aria-label={`${item.day}: ${item.students} students`}
                    />

                    <span
                      className="lux-bar project-bar"
                      style={{
                        "--bar-height": `${item.projects}%`,
                        "--delay": `${index * 90 + 50}ms`,
                      }}
                      data-tooltip={`${item.projects} projects`}
                      tabIndex="0"
                      aria-label={`${item.day}: ${item.projects} projects`}
                    />
                  </div>
                  <span className="lux-day">{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lux-chart-note">
            <span className="lux-note-dot" />
            Activity data for the selected overview
          </div>
        </InteractiveCard>

        {/* COMPLETION RING */}
        <InteractiveCard className="lux-card lux-completion lux-reveal">
          <div className="lux-card-heading">
            <div>
              <h3>Learning progress</h3>
              <p>Overall course completion</p>
            </div>
            <span className="lux-card-menu">•••</span>
          </div>

          <div className="lux-ring-container">
            <div className="lux-ring">
              <div className="lux-ring-inner">
                <strong><AnimatedNumber value={72} suffix="%" /></strong>
                <span>Completed</span>
              </div>
            </div>
          </div>

          <div className="lux-ring-details">
            <div>
              <span><i className="ring-complete" /> Completed</span>
              <strong>72%</strong>
            </div>
            <div>
              <span><i className="ring-remaining" /> Remaining</span>
              <strong>28%</strong>
            </div>
          </div>
        </InteractiveCard>
      </section>

      {/* PERFORMANCE BREAKDOWN */}
      <section className="lux-section-heading lux-reveal">
        <div>
          <span className="lux-overline">DETAILED INSIGHTS</span>
          <h2>Performance breakdown</h2>
        </div>

        <div className="lux-tabs">
          {["Overview", "Courses", "Projects"].map((tab) => (
            <MagneticButton
              key={tab}
              className={activeTab === tab ? "selected" : ""}
              onClick={() => setActiveTab(tab)}
              aria-pressed={activeTab === tab}
            >
              {tab}
            </MagneticButton>
          ))}
        </div>
      </section>

      {/* BREAKDOWN CONTENT */}
      <InteractiveCard className="lux-card lux-breakdown lux-reveal" key={activeTab}>
        {activeTab === "Overview" && (
          <>
            <h3>Platform performance</h3>
            <p className="lux-muted">
              Key indicators across your training platform.
            </p>

            {overviewData.map((item) => (
              <div className="lux-progress-row" key={item.label}>
                <div>
                  <span>{item.label}</span>
                  <strong>{item.value}%</strong>
                </div>
                <ProgressBar value={item.value} />
              </div>
            ))}
          </>
        )}

        {activeTab === "Courses" && (
          <>
            <h3>Course completion</h3>
            <p className="lux-muted">
              Progress across available training courses.
            </p>

            {courseData.map((item) => (
              <div className="lux-progress-row" key={item.name}>
                <div>
                  <span>{item.name}</span>
                  <strong>{item.progress}%</strong>
                </div>
                <ProgressBar value={item.progress} />
              </div>
            ))}
          </>
        )}

        {activeTab === "Projects" && (
          <>
            <h3>Project summary</h3>
            <p className="lux-muted">
              A snapshot of project participation.
            </p>

            <div className="lux-project-summary">
              <div>
                <strong>45</strong>
                <span>Completed</span>
              </div>
              <div>
                <strong>18</strong>
                <span>In progress</span>
              </div>
              <div>
                <strong>92%</strong>
                <span>Review success</span>
              </div>
            </div>
          </>
        )}
      </InteractiveCard>

      {/* COURSE TABLE */}
      <InteractiveCard className="lux-card lux-course-card lux-reveal">
        <div className="lux-card-heading lux-table-heading">
          <div>
            <span className="lux-overline">COURSE INSIGHTS</span>
            <h3>Course performance</h3>
            <p>Student participation and learning progress.</p>
          </div>

          <input
            type="search"
            placeholder="Search courses..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search courses"
          />
        </div>

        <div className="lux-table-wrap">
          <table className="lux-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Students</th>
                <th>Completion</th>
                <th>Performance</th>
              </tr>
            </thead>

            <tbody>
              {filteredCourses.map((course, index) => (
                <tr
                  key={course.name}
                  style={{ "--row-delay": `${index * 70}ms` }}
                >
                  <td>
                    <div className="lux-course-name">
                      <span>▤</span>
                      <div>
                        <strong>{course.name}</strong>
                        <small>{course.category}</small>
                      </div>
                    </div>
                  </td>

                  <td>{course.students}</td>

                  <td>
                    <div className="lux-table-progress">
                      <strong>{course.progress}%</strong>
                      <ProgressBar value={course.progress} />
                    </div>
                  </td>

                  <td>
                    <span
                      className={`lux-performance-tag ${
                        course.progress < 60 ? "needs-attention" : ""
                      }`}
                    >
                      {course.progress >= 75
                        ? "Excellent"
                        : course.progress >= 60
                        ? "Good"
                        : "Needs attention"}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredCourses.length === 0 && (
                <tr>
                  <td colSpan="4" className="lux-empty">
                    No matching courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </InteractiveCard>

      {/* FOOTER */}
      <footer className="lux-footer">
        <span>7 CODE ARENA</span>
        <p>Learning today. Leading tomorrow.</p>
        <small>Dashboard preview uses sample analytics data.</small>
      </footer>

    </main>
  );
}
