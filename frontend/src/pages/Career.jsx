import { useEffect, useMemo, useState } from "react";
import "./Career.css";

const phases = [
  {
    id: 1,
    title: "Web Development Fundamentals",
    subtitle: "Build a strong foundation",
    duration: "4–5 Weeks",
    icon: "🌐",
    topics: [
      "HTML5 structure and semantic elements",
      "Forms, tables, links and media",
      "CSS3 selectors and box model",
      "Flexbox and CSS Grid",
      "Responsive design and media queries",
      "JavaScript variables and data types",
      "Operators and conditional statements",
      "Loops and functions",
      "Arrays and array methods",
      "Objects and object methods",
      "DOM manipulation",
      "Events and event listeners",
      "ES6+ features",
      "Arrow functions and destructuring",
      "Promises and callbacks",
      "Async/Await",
      "Fetch API and JSON",
    ],
  },
  {
    id: 2,
    title: "React.js Frontend Development",
    subtitle: "Create interactive user interfaces",
    duration: "4–5 Weeks",
    icon: "⚛️",
    topics: [
      "Introduction to React",
      "Vite and React project setup",
      "JSX fundamentals",
      "Components and component structure",
      "Props and component communication",
      "State and useState",
      "Events and conditional rendering",
      "Rendering lists and keys",
      "useEffect hook",
      "Forms and controlled components",
      "Form validation",
      "React Router DOM",
      "Nested and protected routes",
      "API integration using Axios",
      "Context API",
      "Redux Toolkit basics",
      "Reusable components",
      "React project structure",
    ],
  },
  {
    id: 3,
    title: "Node.js Backend Development",
    subtitle: "Understand server-side JavaScript",
    duration: "2 Weeks",
    icon: "🟢",
    topics: [
      "Introduction to Node.js",
      "Node.js installation and setup",
      "NPM and package.json",
      "Node.js modules",
      "CommonJS and ES modules",
      "File System module",
      "Path and OS modules",
      "HTTP module",
      "Environment variables",
      "Event loop",
      "Asynchronous programming",
      "Error handling",
      "Building a basic server",
    ],
  },
  {
    id: 4,
    title: "Express.js & REST API Development",
    subtitle: "Build backend APIs",
    duration: "2–3 Weeks",
    icon: "🚀",
    topics: [
      "Express.js introduction",
      "Express server setup",
      "Routing and route parameters",
      "Request and response objects",
      "Middleware",
      "REST API principles",
      "GET, POST, PUT and DELETE",
      "Controllers and routes",
      "Centralized error handling",
      "Input validation",
      "Authentication and authorization",
      "JWT authentication",
      "Password hashing with bcrypt",
      "Protected routes",
      "API testing with Postman",
    ],
  },
  {
    id: 5,
    title: "MongoDB & Mongoose",
    subtitle: "Store and manage application data",
    duration: "2–3 Weeks",
    icon: "🍃",
    topics: [
      "Database fundamentals",
      "SQL vs NoSQL",
      "MongoDB introduction",
      "Collections and documents",
      "BSON and JSON",
      "CRUD operations",
      "MongoDB queries",
      "Filtering and sorting",
      "Mongoose installation",
      "Schemas and models",
      "Validation",
      "Relationships and references",
      "Population",
      "Aggregation basics",
      "MongoDB Atlas",
      "Database connection with Node.js",
    ],
  },
  {
    id: 6,
    title: "Full Stack MERN Integration",
    subtitle: "Connect frontend, backend and database",
    duration: "3 Weeks",
    icon: "🔗",
    topics: [
      "MERN architecture",
      "React frontend and Express backend connection",
      "Axios API requests",
      "MongoDB database integration",
      "User registration",
      "User login and logout",
      "JWT-based authentication",
      "Protected frontend routes",
      "CRUD application",
      "Role-based access",
      "File uploads",
      "Frontend and backend validation",
      "Loading and error states",
      "Complete full-stack application",
      "Environment configuration",
      "Application testing",
    ],
  },
  {
    id: 7,
    title: "Industry Skills & Deployment",
    subtitle: "Prepare for professional development work",
    duration: "2 Weeks",
    icon: "💼",
    topics: [
      "Git fundamentals",
      "GitHub repositories",
      "Branches and pull requests",
      "Team collaboration",
      "Postman API testing",
      "Debugging techniques",
      "Testing fundamentals",
      "Frontend and backend deployment",
      "Environment variables in production",
      "Basic Docker concepts",
      "Agile methodology",
      "Scrum and sprint planning",
      "Code review",
      "Technical documentation",
      "Project presentation",
      "Resume and GitHub portfolio",
      "Interview preparation",
      "Job application strategy",
    ],
  },
];

const milestones = [
  "HTML + CSS",
  "JavaScript Fundamentals",
  "JavaScript Advanced",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB + Mongoose",
  "Full Stack Integration",
  "Git + GitHub + Postman",
  "DSA + Interview Preparation",
  "Build 4 Real-world Projects",
  "Resume + GitHub + Job Applications",
];

const projects = [
  {
    number: "01",
    title: "Personal Portfolio Website",
    level: "Beginner",
    stack: "HTML, CSS, JavaScript",
    description:
      "Build a responsive personal website to introduce yourself and showcase your skills.",
    features: [
      "About me section",
      "Skills and technologies",
      "Projects showcase",
      "Contact form",
      "Responsive layout",
    ],
  },
  {
    number: "02",
    title: "Task Management App",
    level: "Beginner+",
    stack: "React.js",
    description:
      "Create a task manager where users can organize and track their daily work.",
    features: [
      "Add new tasks",
      "Edit and delete tasks",
      "Mark tasks as completed",
      "Filter tasks",
      "Save data in LocalStorage",
    ],
  },
  {
    number: "03",
    title: "E-commerce Website",
    level: "Intermediate",
    stack: "React, Node.js, Express, MongoDB",
    description:
      "Develop an online shopping application with product and order management.",
    features: [
      "Product listing",
      "Product details",
      "User login and registration",
      "Shopping cart",
      "Order management",
    ],
  },
  {
    number: "04",
    title: "Learning Management System",
    level: "Advanced",
    stack: "Complete MERN Stack",
    description:
      "Build a full-stack learning platform with student and admin dashboards.",
    features: [
      "Student and admin dashboards",
      "Authentication and authorization",
      "Course management",
      "Progress tracking",
      "Role-based access",
    ],
  },
];

const additionalSkills = [
  {
    title: "DSA Basics",
    detail: "Arrays, strings, sorting, searching and basic problem solving.",
    icon: "🧩",
  },
  {
    title: "SQL Basics",
    detail: "Tables, SELECT, INSERT, UPDATE, DELETE, joins and queries.",
    icon: "🗄️",
  },
  {
    title: "OOP Concepts",
    detail: "Classes, objects, inheritance, polymorphism and encapsulation.",
    icon: "🏗️",
  },
  {
    title: "DBMS",
    detail: "Database design, keys, normalization and transactions.",
    icon: "📚",
  },
  {
    title: "Operating Systems",
    detail: "Processes, threads, memory and basic OS concepts.",
    icon: "💻",
  },
  {
    title: "Computer Networks",
    detail: "HTTP, HTTPS, DNS, IP addresses and client-server communication.",
    icon: "🌍",
  },
  {
    title: "Interview Preparation",
    detail: "JavaScript, React, Node.js, Express and MongoDB questions.",
    icon: "🎯",
  },
  {
    title: "Professional Profile",
    detail: "GitHub portfolio, resume, LinkedIn and job applications.",
    icon: "📄",
  },
];

const resources = [
  {
    name: "Apna College",
    type: "YouTube Learning",
    detail: "Beginner-friendly programming and web development lessons.",
    url: "https://www.youtube.com/@ApnaCollegeOfficial",
  },
  {
    name: "Chai aur Code",
    type: "YouTube Learning",
    detail: "Practical JavaScript, React and backend development.",
    url: "https://www.youtube.com/@chaiaurcode",
  },
  {
    name: "freeCodeCamp",
    type: "Free Courses",
    detail: "Structured programming lessons and practical exercises.",
    url: "https://www.freecodecamp.org/",
  },
  {
    name: "MDN Web Docs",
    type: "Documentation",
    detail: "Official learning references for HTML, CSS and JavaScript.",
    url: "https://developer.mozilla.org/",
  },
  {
    name: "MongoDB University",
    type: "Free Courses",
    detail: "Learn MongoDB through guided courses and exercises.",
    url: "https://learn.mongodb.com/",
  },
];

const studyRoutine = [
  { time: "30 min", title: "Concept Learning", detail: "Understand one topic and its examples.", icon: "📖" },
  { time: "45 min", title: "Practical Coding", detail: "Write code yourself and solve small exercises.", icon: "💻" },
  { time: "30 min", title: "Project Development", detail: "Apply what you learned to a real project.", icon: "🛠️" },
  { time: "15 min", title: "Revision & MCQs", detail: "Revise concepts and test your understanding.", icon: "🧠" },
];

const questions = [
  { q: "Which HTML tag is used for the largest heading?", o: ["<h6>", "<h1>", "<head>", "<p>"], a: 1, e: "The h1 element represents the highest-level heading." },
  { q: "Which CSS property changes text color?", o: ["font-style", "background", "color", "text-size"], a: 2, e: "The color property sets the foreground text color." },
  { q: "Which CSS layout is one-dimensional?", o: ["Grid", "Flexbox", "Table", "Float"], a: 1, e: "Flexbox is designed primarily for one-dimensional layouts." },
  { q: "Which keyword declares a block-scoped variable?", o: ["var", "let", "define", "static"], a: 1, e: "let declares a block-scoped variable." },
  { q: "Which method adds an item to the end of an array?", o: ["pop()", "shift()", "push()", "slice()"], a: 2, e: "push() adds one or more items to the end of an array." },
  { q: "What does === check in JavaScript?", o: ["Only value", "Only type", "Value and type", "Nothing"], a: 2, e: "Strict equality checks value and type without coercion." },
  { q: "Which method converts JSON text into an object?", o: ["JSON.stringify()", "JSON.parse()", "Object.create()", "JSON.object()"], a: 1, e: "JSON.parse() converts valid JSON text into a JavaScript value." },
  { q: "What does async make a function return?", o: ["String", "Array", "Promise", "Boolean"], a: 2, e: "An async function always returns a Promise." },
  { q: "What is JSX in React?", o: ["A database", "A syntax extension", "A server", "A CSS library"], a: 1, e: "JSX lets developers write HTML-like syntax in JavaScript." },
  { q: "Which React hook manages local component state?", o: ["useEffect", "useState", "useRoute", "useFetch"], a: 1, e: "useState adds state to a function component." },
  { q: "Why are keys used when rendering React lists?", o: ["For styling", "For identity", "For routing", "For API calls"], a: 1, e: "Keys help React identify list items between renders." },
  { q: "Which hook is commonly used for side effects?", o: ["useEffect", "useState", "useMemo", "useId"], a: 0, e: "useEffect is used to synchronize with external systems." },
  { q: "What is Node.js?", o: ["A database", "A JavaScript runtime", "A CSS framework", "An editor"], a: 1, e: "Node.js runs JavaScript outside the browser." },
  { q: "Which command initializes a Node project?", o: ["npm start", "npm init", "node install", "npm build"], a: 1, e: "npm init creates a package.json file." },
  { q: "Which file commonly stores Node project metadata?", o: ["index.html", "package.json", "style.css", "README.png"], a: 1, e: "package.json stores project metadata, scripts and dependencies." },
  { q: "What is the Node.js event loop used for?", o: ["Styling", "Managing asynchronous operations", "Database design", "HTML rendering"], a: 1, e: "The event loop coordinates asynchronous callbacks and tasks." },
  { q: "Which Express method handles GET requests?", o: ["app.post()", "app.put()", "app.get()", "app.delete()"], a: 2, e: "app.get() defines a route for HTTP GET requests." },
  { q: "What is Express middleware?", o: ["A database", "A function in request-response flow", "A CSS file", "A browser"], a: 1, e: "Middleware functions can access request, response and next." },
  { q: "Which HTTP method is generally used to create a resource?", o: ["GET", "POST", "DELETE", "OPTIONS"], a: 1, e: "POST is commonly used to submit data and create resources." },
  { q: "What does REST stand for?", o: ["Representational State Transfer", "Remote Server Tool", "Request State Table", "React Server Transfer"], a: 0, e: "REST stands for Representational State Transfer." },
  { q: "What is JWT commonly used for?", o: ["Styling", "Authentication", "Image editing", "Compilation"], a: 1, e: "JWTs are commonly used to transmit signed claims for authentication." },
  { q: "Which library is commonly used to hash passwords in Node?", o: ["Axios", "Bcrypt", "Multer", "Nodemon"], a: 1, e: "bcrypt is commonly used for password hashing." },
  { q: "MongoDB stores data primarily as:", o: ["Rows", "Documents", "CSS rules", "HTML tags"], a: 1, e: "MongoDB stores records as BSON documents." },
  { q: "A group of MongoDB documents is called:", o: ["Table", "Collection", "Schema file", "Component"], a: 1, e: "A collection contains MongoDB documents." },
  { q: "Which Mongoose method is commonly used to define a model?", o: ["mongoose.model()", "mongoose.route()", "mongoose.render()", "mongoose.fetch()"], a: 0, e: "mongoose.model() creates a model from a schema." },
  { q: "Which operation reads documents from MongoDB?", o: ["insertMany()", "find()", "deleteOne()", "updateOne()"], a: 1, e: "find() retrieves matching documents." },
  { q: "What does CRUD stand for?", o: ["Create Read Update Delete", "Copy Run Upload Download", "Create Remove Use Deploy", "Code Review Update Design"], a: 0, e: "CRUD describes the four basic data operations." },
  { q: "Which tool is commonly used to test APIs?", o: ["Figma", "Postman", "Photoshop", "Excel"], a: 1, e: "Postman helps send requests and inspect API responses." },
  { q: "Which Git command uploads local commits to a remote repository?", o: ["git pull", "git push", "git init", "git status"], a: 1, e: "git push sends local commits to a remote repository." },
  { q: "What is the purpose of deployment?", o: ["Delete code", "Make an application available to users", "Rename variables", "Format CSS"], a: 1, e: "Deployment publishes an application to an environment where users can access it." },
];

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function Career() {
  const [completed, setCompleted] = useState(() =>
    readStorage("career2027Milestones", [])
  );
  const [topicProgress, setTopicProgress] = useState(() =>
    readStorage("career2027Topics", {})
  );
  const [expandedPhase, setExpandedPhase] = useState(1);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1800);
  const [quizResult, setQuizResult] = useState(() =>
    readStorage("career2027QuizResult", null)
  );
  const [resume, setResume] = useState(null);
  const [resumeError, setResumeError] = useState("");
  const [showCertificate, setShowCertificate] = useState(false);

  const totalTopics = useMemo(
    () => phases.reduce((sum, phase) => sum + phase.topics.length, 0),
    []
  );

  const finishedTopics = Object.values(topicProgress).filter(Boolean).length;
  const milestonePercent = Math.round((completed.length / milestones.length) * 100);
  const topicPercent = Math.round((finishedTopics / totalTopics) * 100);

  useEffect(() => {
    localStorage.setItem("career2027Milestones", JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem("career2027Topics", JSON.stringify(topicProgress));
  }, [topicProgress]);

  useEffect(() => {
    if (!quizStarted || quizResult) return;
    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }
    const timer = setTimeout(() => setTimeLeft((time) => time - 1), 1000);
    return () => clearTimeout(timer);
  }, [quizStarted, timeLeft, quizResult]);

  function toggleMilestone(index) {
    setCompleted((old) =>
      old.includes(index)
        ? old.filter((item) => item !== index)
        : [...old, index]
    );
  }

  function toggleTopic(phaseId, topic) {
    const key = `${phaseId}-${topic}`;
    setTopicProgress((old) => ({ ...old, [key]: !old[key] }));
  }

  function phaseCompletion(phase) {
    const done = phase.topics.filter(
      (topic) => topicProgress[`${phase.id}-${topic}`]
    ).length;
    return { done, total: phase.topics.length };
  }

  function startQuiz() {
    setAnswers({});
    setCurrentQuestion(0);
    setTimeLeft(1800);
    setQuizResult(null);
    setQuizStarted(true);
    setShowQuiz(true);
  }

  function finishQuiz() {
    const score = questions.reduce(
      (sum, question, index) => sum + (answers[index] === question.a ? 1 : 0),
      0
    );
    const result = {
      score,
      total: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      passed: (score / questions.length) * 100 >= 70,
      date: new Date().toLocaleDateString(),
    };
    setQuizResult(result);
    localStorage.setItem("career2027QuizResult", JSON.stringify(result));
    setQuizStarted(false);
  }

  function handleResume(event) {
    const file = event.target.files?.[0];
    setResumeError("");
    if (!file) return;
    if (file.type !== "application/pdf") {
      setResumeError("Please upload a PDF file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setResumeError("File size must be less than 5 MB.");
      return;
    }
    setResume(file);
  }

  function shareCertificate() {
    const message = `I completed the 7CodeArena MERN Stack Developer assessment with ${quizResult?.percentage}% score.`;
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://www.linkedin.com/")}&summary=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <main className="career-page">
      <section className="career-hero">
        <div className="career-hero-content">
          <span className="career-eyebrow">7CodeArena · Career Development</span>
          <h1>MERN Stack Developer Roadmap 2027 🚀</h1>
          <p>
            Zero confusion → Strong coding → Real-world projects → Job-ready
            MERN Developer.
          </p>
          <div className="career-hero-tags">
            <span>7 Learning Phases</span>
            <span>4 Real-world Projects</span>
            <span>Job Preparation</span>
          </div>
          <a href="#mern-roadmap" className="career-primary-btn">
            Explore My Roadmap <span>→</span>
          </a>
        </div>
        <div className="career-hero-art" aria-hidden="true">
          <div className="career-orbit orbit-one">REACT</div>
          <div className="career-orbit orbit-two">NODE</div>
          <div className="career-orbit orbit-three">MONGO</div>
          <div className="career-hero-logo">MERN</div>
        </div>
      </section>

      <section className="career-overview" id="mern-roadmap">
        <div className="career-section-heading">
          <span className="career-kicker">YOUR LEARNING JOURNEY</span>
          <h2>Complete MERN Stack Learning Roadmap</h2>
          <p>Learn concepts, practise coding and build projects phase by phase.</p>
        </div>

        <div className="career-progress-panel">
          <div className="career-progress-top">
            <div>
              <span className="career-muted">Overall milestone progress</span>
              <h3>{milestonePercent}% Completed</h3>
            </div>
            <strong>{completed.length} of 12 milestones</strong>
          </div>
          <div className="career-progress-track">
            <div style={{ width: `${milestonePercent}%` }} />
          </div>
          <div className="career-progress-bottom">
            <span>Topic completion: {topicPercent}%</span>
            <span>{finishedTopics} / {totalTopics} topics completed</span>
          </div>
        </div>

        <div className="career-phase-list">
          {phases.map((phase) => {
            const progress = phaseCompletion(phase);
            const percent = Math.round((progress.done / progress.total) * 100);
            const isOpen = expandedPhase === phase.id;

            return (
              <article className={`career-phase-card ${isOpen ? "active" : ""}`} key={phase.id}>
                <button
                  type="button"
                  className="career-phase-header"
                  onClick={() => setExpandedPhase(isOpen ? null : phase.id)}
                  aria-expanded={isOpen}
                >
                  <span className="career-phase-icon">{phase.icon}</span>
                  <span className="career-phase-title">
                    <small>PHASE {phase.id}</small>
                    <strong>{phase.title}</strong>
                    <span>{phase.subtitle}</span>
                  </span>
                  <span className="career-phase-duration">{phase.duration}</span>
                  <span className="career-phase-count">
                    {progress.done}/{progress.total}
                  </span>
                  <span className="career-chevron">{isOpen ? "−" : "+"}</span>
                </button>

                <div className="career-phase-progress">
                  <div style={{ width: `${percent}%` }} />
                </div>

                {isOpen && (
                  <div className="career-phase-body">
                    <div className="career-topic-heading">
                      <strong>Learning Topics</strong>
                      <span>{percent}% completed</span>
                    </div>
                    <div className="career-topic-grid">
                      {phase.topics.map((topic, index) => {
                        const key = `${phase.id}-${topic}`;
                        return (
                          <label className="career-topic-item" key={key}>
                            <input
                              type="checkbox"
                              checked={!!topicProgress[key]}
                              onChange={() => toggleTopic(phase.id, topic)}
                            />
                            <span className="career-topic-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span>{topic}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="career-section">
        <div className="career-section-heading">
          <span className="career-kicker">LEARN BY BUILDING</span>
          <h2>4 Real-World Projects You Should Build</h2>
          <p>Tutorials se aage badho. Khud projects banao, test karo aur GitHub par upload karo.</p>
        </div>
        <div className="career-project-grid">
          {projects.map((project) => (
            <article className="career-project-card" key={project.number}>
              <div className="career-project-top">
                <span className="career-project-number">{project.number}</span>
                <span className="career-level">{project.level}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="career-stack">{project.stack}</div>
              <strong className="career-feature-title">Features to build</strong>
              <ul>
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="career-section career-routine-section">
        <div className="career-section-heading">
          <span className="career-kicker">CONSISTENCY MATTERS</span>
          <h2>Your Daily 2-Hour Study Routine</h2>
          <p>Roz ke 2 focused hours tumhari coding skills ko steadily improve kar sakte hain.</p>
        </div>
        <div className="career-routine-grid">
          {studyRoutine.map((item) => (
            <article className="career-routine-card" key={item.title}>
              <span className="career-routine-icon">{item.icon}</span>
              <strong>{item.time}</strong>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
        <div className="career-golden-rule">
          <span>💡</span>
          <div>
            <strong>Golden Rule: 30% Theory + 70% Practical Coding</strong>
            <p>Har topic ko khud code karo. Sirf videos dekhne se coding confidence develop nahi hota.</p>
          </div>
        </div>
      </section>

      <section className="career-section">
        <div className="career-section-heading">
          <span className="career-kicker">BEYOND MERN</span>
          <h2>Additional Job-Ready Skills</h2>
          <p>Technical interviews aur professional development ke liye in fundamentals ko bhi cover karo.</p>
        </div>
        <div className="career-additional-grid">
          {additionalSkills.map((skill) => (
            <article className="career-additional-card" key={skill.title}>
              <span>{skill.icon}</span>
              <div>
                <h3>{skill.title}</h3>
                <p>{skill.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="career-section">
        <div className="career-section-heading">
          <span className="career-kicker">KEEP LEARNING</span>
          <h2>Recommended Learning Resources</h2>
          <p>Concepts samajhne ke liye trusted learning resources aur documentation use karo.</p>
        </div>
        <div className="career-resource-grid">
          {resources.map((resource) => (
            <article className="career-resource-card" key={resource.name}>
              <span className="career-resource-type">{resource.type}</span>
              <h3>{resource.name}</h3>
              <p>{resource.detail}</p>
              <a href={resource.url} target="_blank" rel="noreferrer">
                Explore Resource ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="career-section career-milestone-section">
        <div className="career-section-heading">
          <span className="career-kicker">TRACK YOUR GROWTH</span>
          <h2>MERN Developer Progress Tracker</h2>
          <p>Har milestone complete karne ke baad checkbox mark karo. Progress automatically save hogi.</p>
        </div>
        <div className="career-milestone-card">
          <div className="career-milestone-summary">
            <div>
              <strong>{completed.length}/12</strong>
              <span>Milestones completed</span>
            </div>
            <strong>{milestonePercent}%</strong>
          </div>
          <div className="career-progress-track">
            <div style={{ width: `${milestonePercent}%` }} />
          </div>
          <div className="career-milestone-list">
            {milestones.map((milestone, index) => (
              <label className="career-milestone-item" key={milestone}>
                <input
                  type="checkbox"
                  checked={completed.includes(index)}
                  onChange={() => toggleMilestone(index)}
                />
                <span className="career-milestone-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{milestone}</span>
                {completed.includes(index) && <span className="career-done-label">Completed</span>}
              </label>
            ))}
          </div>
        </div>
      </section>

      <section className="career-section career-assessment-section">
        <div className="career-section-heading">
          <span className="career-kicker">TEST YOUR KNOWLEDGE</span>
          <h2>MERN Stack Skill Assessment</h2>
          <p>30 questions · 30 minutes · 70% passing score</p>
        </div>

        {!showQuiz && (
          <div className="career-assessment-card">
            <div className="career-assessment-icon">📝</div>
            <h3>Ready to test your MERN knowledge?</h3>
            <p>HTML, CSS, JavaScript, React, Node.js, Express, MongoDB, Git and deployment se questions honge.</p>
            {quizResult && (
              <div className="career-previous-result">
                Previous attempt: <strong>{quizResult.percentage}%</strong>
                <span className={quizResult.passed ? "passed" : "failed"}>
                  {quizResult.passed ? "Passed" : "Not Passed"}
                </span>
              </div>
            )}
            <button className="career-primary-btn" onClick={startQuiz}>
              {quizResult ? "Retake Assessment" : "Start Assessment"} →
            </button>
          </div>
        )}

        {showQuiz && !quizResult && (
          <div className="career-quiz-card">
            <div className="career-quiz-top">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <strong>⏱ {minutes}:{String(seconds).padStart(2, "0")}</strong>
            </div>
            <div className="career-quiz-progress">
              <div style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} />
            </div>
            <h3>{questions[currentQuestion].q}</h3>
            <div className="career-options">
              {questions[currentQuestion].o.map((option, index) => (
                <label className={answers[currentQuestion] === index ? "selected" : ""} key={option}>
                  <input
                    type="radio"
                    name={`question-${currentQuestion}`}
                    checked={answers[currentQuestion] === index}
                    onChange={() => setAnswers((old) => ({ ...old, [currentQuestion]: index }))}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            <div className="career-quiz-actions">
              <button
                className="career-secondary-btn"
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion((old) => old - 1)}
              >
                ← Previous
              </button>
              {currentQuestion < questions.length - 1 ? (
                <button className="career-primary-btn" onClick={() => setCurrentQuestion((old) => old + 1)}>
                  Next Question →
                </button>
              ) : (
                <button className="career-primary-btn" onClick={finishQuiz}>
                  Submit Assessment
                </button>
              )}
            </div>
            <p className="career-answered-count">
              {Object.keys(answers).length} of {questions.length} questions answered
            </p>
          </div>
        )}

        {quizResult && showQuiz && (
          <div className="career-result-card">
            <span className="career-result-icon">{quizResult.passed ? "🏆" : "📘"}</span>
            <h3>{quizResult.passed ? "Congratulations! You Passed." : "Keep Practising!"}</h3>
            <strong className="career-result-score">{quizResult.percentage}%</strong>
            <p>You scored {quizResult.score} out of {quizResult.total}. Passing score is 70%.</p>
            <div className="career-quiz-actions">
              <button className="career-secondary-btn" onClick={() => setShowQuiz(false)}>Close</button>
              <button className="career-primary-btn" onClick={startQuiz}>Try Again</button>
              {quizResult.passed && (
                <button className="career-primary-btn" onClick={() => setShowCertificate(true)}>
                  View Certificate
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="career-section career-resume-section">
        <div className="career-section-heading">
          <span className="career-kicker">CAREER TOOLKIT</span>
          <h2>Resume & Job Preparation</h2>
          <p>Apne projects, skills aur achievements ko professional profile mein present karo.</p>
        </div>
        <div className="career-resume-card">
          <div className="career-resume-icon">📄</div>
          <div className="career-resume-content">
            <h3>Upload Your Resume</h3>
            <p>PDF format only · Maximum file size 5 MB</p>
            <label className="career-upload-btn">
              Choose Resume
              <input type="file" accept="application/pdf" onChange={handleResume} />
            </label>
            {resume && <p className="career-upload-success">✓ {resume.name}</p>}
            {resumeError && <p className="career-upload-error">{resumeError}</p>}
            {resume && (
              <button
                className="career-secondary-btn"
                onClick={() => window.open(URL.createObjectURL(resume), "_blank", "noopener,noreferrer")}
              >
                View Resume
              </button>
            )}
          </div>
          <div className="career-resume-checklist">
            <strong>Job application checklist</strong>
            <span>✓ Updated resume</span>
            <span>✓ GitHub with 4 projects</span>
            <span>✓ LinkedIn profile</span>
            <span>✓ Interview practice</span>
            <span>✓ Regular job applications</span>
          </div>
        </div>
      </section>

      {showCertificate && quizResult?.passed && (
        <div className="career-modal-backdrop" onClick={() => setShowCertificate(false)}>
          <div className="career-certificate" onClick={(event) => event.stopPropagation()}>
            <button className="career-modal-close" onClick={() => setShowCertificate(false)}>×</button>
            <span className="career-certificate-logo">7CodeArena</span>
            <span className="career-certificate-label">CERTIFICATE OF ACHIEVEMENT</span>
            <h2>Assessment Completion</h2>
            <p>This certificate recognises successful completion of the</p>
            <h3>MERN Stack Developer Assessment</h3>
            <p>Assessment score</p>
            <strong className="career-certificate-score">{quizResult.percentage}%</strong>
            <p className="career-certificate-date">{quizResult.date}</p>
            <div className="career-certificate-actions">
              <button className="career-primary-btn" onClick={() => window.print()}>Print Certificate</button>
              <button className="career-secondary-btn" onClick={shareCertificate}>Share on LinkedIn ↗</button>
            </div>
          </div>
        </div>
      )}

      <section className="career-final-banner">
        <span>YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>Become a Job-Ready MERN Stack Developer.</h2>
        <p>
          Consistent practice, real projects and interview preparation —
          your progress is built one day at a time.
        </p>
        <a href="#mern-roadmap">Continue Learning ↑</a>
      </section>
    </main>
  );
}

export default Career;