
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCourses } from "../services/courseService";
import "./Learning.css";

const commonSkills = [
  {
    id: "version-control",
    title: "Git & GitHub",
    category: "Development",
    level: "Beginner",
    duration: "2 Weeks",
    icon: "🐙",
    description: "Learn version control, repositories, branches and collaboration.",
    progress: 0,
  },
  {
    id: "agile-scrum",
    title: "Agile & Scrum",
    category: "Management",
    level: "Beginner",
    duration: "2 Weeks",
    icon: "🔄",
    description: "Understand Agile principles, Scrum roles and sprint planning.",
    progress: 0,
  },
  {
    id: "project-management",
    title: "Project Management",
    category: "Management",
    level: "Beginner",
    duration: "2 Weeks",
    icon: "📋",
    description: "Learn project planning, task management and teamwork.",
    progress: 0,
  },
  {
    id: "communication",
    title: "Communication",
    category: "Professional Skills",
    level: "Beginner",
    duration: "1 Week",
    icon: "💬",
    description: "Improve professional communication and workplace confidence.",
    progress: 0,
  },
  {
    id: "technical-documentation",
    title: "Technical Documentation",
    category: "Professional Skills",
    level: "Beginner",
    duration: "2 Weeks",
    icon: "📄",
    description: "Write clear documentation, README files and project reports.",
    progress: 0,
  },
  {
    id: "testing-code-review",
    title: "Testing & Code Review",
    category: "Quality Assurance",
    level: "Intermediate",
    duration: "3 Weeks",
    icon: "🧪",
    description: "Understand software testing and code review practices.",
    progress: 0,
  },
  {
    id: "security-awareness",
    title: "Security Awareness",
    category: "Security",
    level: "Intermediate",
    duration: "2 Weeks",
    icon: "🔐",
    description: "Learn secure coding habits and basic application security.",
    progress: 0,
  },
  {
    id: "devops-delivery",
    title: "DevOps & Delivery",
    category: "Development",
    level: "Intermediate",
    duration: "3 Weeks",
    icon: "🚀",
    description: "Explore deployment, CI/CD and development workflows.",
    progress: 0,
  },
];

const mernAreas = [
  "Development Workflow",
  "Frontend–Backend Collaboration",
  "API Integration Practices",
  "Database Management Practices",
  "Authentication & Security Practices",
  "Testing & Debugging Workflow",
  "Deployment Practices",
];

const roleSkills = [
  {
    id: "mern-developer",
    title: "MERN Stack Developer",
    category: "Web Development",
    level: "Intermediate",
    duration: "8 Weeks",
    icon: "💻",
    description: "Learn how to build complete web applications using MongoDB, Express, React and Node.js.",
    progress: 0,
    areas: mernAreas,
  },
];

const workflow = [
  { icon: "🔎", step: "01", title: "Explore", desc: "Discover skills" },
  { icon: "📚", step: "02", title: "Learn", desc: "Understand concepts" },
  { icon: "🧠", step: "03", title: "Practice", desc: "Solve exercises" },
  { icon: "🛠️", step: "04", title: "Build", desc: "Create projects" },
  { icon: "🎯", step: "05", title: "Evaluate", desc: "Test your skills" },
  { icon: "🏆", step: "06", title: "Grow", desc: "Become job-ready" },
];

function Learning() {
  const navigate = useNavigate();
  const directoryRef = useRef(null);

  const [dbCourses, setDbCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [level, setLevel] = useState("All Levels");
  const [type, setType] = useState("All Skills");
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  const allSkills = useMemo(
    () => [...commonSkills, ...roleSkills],
    []
  );

  const categories = useMemo(
    () => [
      "All Categories",
      ...new Set(allSkills.map((skill) => skill.category)),
    ],
    [allSkills]
  );

  useEffect(() => {
    let active = true;

    const fetchCourses = async () => {
      try {
        setCoursesLoading(true);
        setCoursesError("");

        const response = await getAllCourses();

        if (!active) return;

        const courses = Array.isArray(response)
          ? response
          : response?.courses || response?.data || [];

        setDbCourses(Array.isArray(courses) ? courses : []);
      } catch (error) {
        if (active) {
          setCoursesError(
            error?.message || "Unable to load courses. Please try again."
          );
        }
      } finally {
        if (active) setCoursesLoading(false);
      }
    };

    fetchCourses();

    return () => {
      active = false;
    };
  }, []);

  const filteredSkills = useMemo(() => {
    return allSkills.filter((skill) => {
      const matchesSearch =
        skill.title.toLowerCase().includes(search.toLowerCase()) ||
        skill.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" || skill.category === category;

      const matchesLevel =
        level === "All Levels" || skill.level === level;

      const matchesType =
        type === "All Skills" ||
        (type === "Common Skills" && commonSkills.some((s) => s.id === skill.id)) ||
        (type === "Role-Based Skills" && roleSkills.some((s) => s.id === skill.id));

      return matchesSearch && matchesCategory && matchesLevel && matchesType;
    });
  }, [allSkills, search, category, level, type]);

  const filteredCourses = useMemo(() => {
    return dbCourses.filter((course) => {
      const title = course.title || course.name || "";
      const courseCategory = course.category || "";

      const matchesSearch = title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All Categories" ||
        courseCategory === category;

      const matchesLevel =
        level === "All Levels" ||
        (course.level || "Beginner") === level;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [dbCourses, search, category, level]);

  const completedSkills = allSkills.filter(
    (skill) => skill.progress >= 100
  ).length;

  const averageProgress = allSkills.length
    ? Math.round(
        allSkills.reduce((sum, skill) => sum + skill.progress, 0) /
          allSkills.length
      )
    : 0;

  const handleExplore = (skill) => {
    navigate(`/learning/${skill.id}`);
  };

  const handleCourseExplore = (course) => {
    if (course._id) {
      navigate(`/learning/${course._id}`);
    }
  };

  const handleEnroll = (id) => {
    setEnrolledCourses((previous) =>
      previous.includes(id)
        ? previous
        : [...previous, id]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setLevel("All Levels");
    setType("All Skills");
  };

  const exploreSkills = () => {
    directoryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="learning-page">

      {/* HERO */}
      <section className="learning-hero">
        <div className="learning-hero-content">
          <span className="learning-eyebrow">
            ✦ 7CODEARENA · LEARNING HUB
          </span>

          <h1>
            Start Learning.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p>
            New to coding? No problem! Learn step by step,
            practice with simple activities and build real-world
            skills at your own pace.
          </p>

          <div className="learning-hero-tags">
            <span>✦ Beginner Friendly</span>
            <span>✦ Learn by Doing</span>
            <span>✦ Practical Skills</span>
          </div>

          <button
            className="learning-hero-btn"
            onClick={exploreSkills}
          >
            Explore Skills <span>→</span>
          </button>
        </div>

        <div className="learning-hero-art">
          <div className="learning-orbit orbit-one"></div>
          <div className="learning-orbit orbit-two"></div>

          <div className="learning-floating floating-code">{"</>"}</div>
          <div className="learning-floating floating-react">⚛️</div>
          <div className="learning-floating floating-star">✦</div>
          <div className="learning-floating floating-book">📚</div>

          <div className="learning-hero-illustration">
            <div className="learning-laptop-screen">
              <div className="learning-laptop-top">
                <i></i><i></i><i></i>
              </div>
              <div className="learning-code-lines">
                <span className="code-purple">const</span> future = <span className="code-pink">"developer"</span>;
                <br />
                <span className="code-purple">function</span> learn() {"{"}
                <br />
                &nbsp;&nbsp;practice();
                <br />
                &nbsp;&nbsp;buildProjects();
                <br />
                &nbsp;&nbsp;<span className="code-pink">return</span> success;
                <br />
                {"}"}
              </div>
            </div>
            <div className="learning-laptop-base"></div>
          </div>

          <div className="learning-hero-caption">
            <span>✦</span>
            Your journey starts here!
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="learning-stats">
        <StatCard
          icon="📚"
          title="Available Skills"
          value={allSkills.length}
          subtitle="Explore new opportunities"
          color="purple"
        />
        <StatCard
          icon="🎯"
          title="Enrolled Skills"
          value={enrolledCourses.length}
          subtitle="Your learning journey"
          color="blue"
        />
        <StatCard
          icon="🏆"
          title="Completed Skills"
          value={completedSkills}
          subtitle="Skills completed"
          color="green"
        />
        <StatCard
          icon="📈"
          title="Average Progress"
          value={`${averageProgress}%`}
          subtitle="Overall skill progress"
          color="orange"
        />
      </section>

      {/* DIRECTORY */}
      <section
        className="learning-programs"
        ref={directoryRef}
        id="learning-directory"
      >
        <div className="learning-program-heading">
          <div>
            <span className="learning-section-label">
              FIND YOUR NEXT SKILL
            </span>
            <h2>Discover & Learn</h2>
            <p>
              Choose a skill, explore the concepts and start
              building your knowledge.
            </p>
          </div>
          <div className="learning-program-icon">🎓</div>
        </div>

        <div className="learning-filters">
          <div className="learning-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search skills and courses..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
          >
            <option>All Levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>

          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option>All Skills</option>
            <option>Common Skills</option>
            <option>Role-Based Skills</option>
          </select>
        </div>

        <div className="learning-results">
          Showing <strong>{filteredSkills.length}</strong> skills
          {search && <> matching <strong>"{search}"</strong></>}
          <button
            className="learning-clear-btn"
            onClick={clearFilters}
          >
            Clear filters ↗
          </button>
        </div>

        {/* COMMON SKILLS */}
        {(type === "All Skills" || type === "Common Skills") && (
          <section className="learning-skill-section">
            <div className="learning-skill-heading common-skill-heading">
              <span>🌱</span>
              <div>
                <h3>Common Industry Skills</h3>
                <p>Build the professional skills every developer needs.</p>
              </div>
              <strong>
                {filteredSkills.filter((skill) =>
                  commonSkills.some((item) => item.id === skill.id)
                ).length} Skills
              </strong>
            </div>

            <div className="learning-skill-grid">
              {filteredSkills
                .filter((skill) =>
                  commonSkills.some((item) => item.id === skill.id)
                )
                .map((skill, index) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    index={index}
                    enrolled={enrolledCourses.includes(skill.id)}
                    onExplore={() => handleExplore(skill)}
                    onEnroll={() => handleEnroll(skill.id)}
                  />
                ))}
            </div>
          </section>
        )}

        {/* ROLE SKILLS */}
        {(type === "All Skills" || type === "Role-Based Skills") && (
          <section className="learning-skill-section">
            <div className="learning-skill-heading role-skill-heading">
              <span>💻</span>
              <div>
                <h3>Role-Based Industry Skills</h3>
                <p>Follow a structured learning path for your career.</p>
              </div>
              <strong>
                {filteredSkills.filter((skill) =>
                  roleSkills.some((item) => item.id === skill.id)
                ).length} Paths
              </strong>
            </div>

            <div className="learning-skill-grid role-grid">
              {filteredSkills
                .filter((skill) =>
                  roleSkills.some((item) => item.id === skill.id)
                )
                .map((skill, index) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    index={index}
                    enrolled={enrolledCourses.includes(skill.id)}
                    onExplore={() => handleExplore(skill)}
                    onEnroll={() => handleEnroll(skill.id)}
                  />
                ))}
            </div>
          </section>
        )}

        {filteredSkills.length === 0 && (
          <div className="learning-empty">
            <span>🔍</span>
            <h3>No matching skills found</h3>
            <p>Try another keyword or change your filters.</p>
            <button onClick={clearFilters}>Reset Filters</button>
          </div>
        )}
      </section>

      {/* DATABASE COURSES */}
      <section className="learning-database-section">
        <div className="learning-database-heading">
          <div>
            <span className="learning-section-label">
              YOUR NEXT LEARNING OPPORTUNITY
            </span>
            <h2>Training Courses</h2>
            <p>Explore courses available from the Training Ground.</p>
          </div>
          <span className="database-icon">🗂️</span>
        </div>

        {coursesLoading ? (
          <div className="learning-course-message">
            <span className="learning-spinner"></span>
            Loading courses...
          </div>
        ) : coursesError ? (
          <div className="learning-course-message learning-error">
            <span>⚠️</span>
            {coursesError}
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="learning-course-grid">
            {filteredCourses.map((course, index) => (
              <DatabaseCourseCard
                key={course._id || index}
                course={course}
                onExplore={() => handleCourseExplore(course)}
              />
            ))}
          </div>
        ) : (
          <div className="learning-empty">
            <span>📘</span>
            <h3>No courses found</h3>
            <p>
              {dbCourses.length
                ? "Try changing your search or filters."
                : "New courses will appear here when available."}
            </p>
            <button onClick={clearFilters}>Clear Filters</button>
          </div>
        )}
      </section>

      {/* LEARNING FEATURES */}
      <section className="learning-feature-grid">
        <div className="learning-feature-card assessment-feature">
          <span>🧠</span>
          <div className="learning-feature-content">
            <span className="learning-section-label">TEST YOUR KNOWLEDGE</span>
            <h3>Learn. Practice. Evaluate.</h3>
            <p>
              Strengthen your understanding with practical exercises,
              assessments and knowledge checks.
            </p>
            <div className="learning-feature-steps">
              <span>Learn</span><span>Practice</span><span>Assess</span>
            </div>
          </div>
        </div>

        <div className="learning-feature-card tracking-feature">
          <span>📊</span>
          <div className="learning-feature-content">
            <span className="learning-section-label">TRACK YOUR GROWTH</span>
            <h3>Your Progress Matters</h3>
            <p>
              Keep exploring new topics, building projects and
              improving your industry readiness.
            </p>
            <div className="learning-feature-steps">
              <span>Track</span><span>Improve</span><span>Grow</span>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="learning-workflow">
        <div className="learning-workflow-heading">
          <span className="learning-section-label">YOUR LEARNING JOURNEY</span>
          <h2>From Beginner to Industry-Ready</h2>
          <p>Every small step takes you closer to your career goals.</p>
        </div>

        <div className="learning-workflow-grid">
          {workflow.map((item) => (
            <div className="learning-workflow-item" key={item.step}>
              <small>STEP {item.step}</small>
              <span>{item.icon}</span>
              <strong>{item.title}</strong>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="learning-footer-note">
        <span>✦</span>
        Keep learning. Keep building. Your future is in progress.
        <span>✦</span>
      </div>

    </main>
  );
}

function StatCard({ icon, title, value, subtitle, color }) {
  return (
    <article className={`learning-stat-card ${color}-stat`}>
      <div className="learning-stat-icon">{icon}</div>
      <div className="learning-stat-content">
        <h3>{title}</h3>
        <strong>{value}</strong>
        <p>{subtitle}</p>
      </div>
      <span className="learning-stat-decoration"></span>
    </article>
  );
}

function SkillCard({ skill, index, enrolled, onExplore, onEnroll }) {
  return (
    <article
      className="learning-skill-card"
      style={{ "--card-index": index }}
    >
      <div className="learning-skill-card-top">
        <div className="learning-skill-icon">{skill.icon}</div>
        <span className="learning-skill-level">{skill.level}</span>
      </div>

      <h4>{skill.title}</h4>
      <p>{skill.description}</p>

      <div className="learning-skill-meta">
        <span>⏱ {skill.duration}</span>
        <span>{skill.progress}% Complete</span>
      </div>

      <div className="learning-progress-track">
        <div style={{ width: `${skill.progress}%` }}></div>
      </div>

      {skill.areas && (
        <div className="learning-skill-areas">
          <strong>Learning areas</strong>
          {skill.areas.map((area) => (
            <span key={area}>✦ {area}</span>
          ))}
        </div>
      )}

      <div className="learning-skill-actions">
        <button
          className="learning-view-btn"
          onClick={onExplore}
        >
          Explore <span>→</span>
        </button>

        <button
          className="learning-enroll-btn"
          onClick={onEnroll}
          disabled={enrolled}
        >
          {enrolled ? "✓ Enrolled" : "Enroll Now"}
        </button>
      </div>
    </article>
  );
}

function DatabaseCourseCard({ course, onExplore }) {
  const title = course.title || course.name || "Untitled Course";
  const description =
    course.description || "Explore this course and improve your skills.";

  return (
    <article className="learning-database-card">
      <div className="learning-database-card-icon">📘</div>

      <span className="learning-database-badge">
        {course.level || "Beginner"}
      </span>

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="learning-database-meta">
        <span>📂 {course.category || "Training"}</span>
      </div>

      <button
        onClick={onExplore}
        disabled={!course._id}
      >
        Explore Course <span>→</span>
      </button>
    </article>
  );
}

export default Learning;
