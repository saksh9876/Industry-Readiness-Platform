
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import "./TopicLearning.css";

// ======================================================
// HELPER: CREATE TOPIC SLUG
// ======================================================

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// ======================================================
// HELPER: CREATE LESSON
// ======================================================

const makeLesson = (
  branch,
  group,
  title,
  subtitle,
  intro,
  why,
  flow,
  example,
  code,
  output,
  task,
  question,
  answer
) => {
  const options = [
    answer,
    ...["HTML", "CSS", "JavaScript", "MongoDB", "Browser", "Database"]
      .filter((item) => item !== answer)
      .slice(0, 3),
  ];

  return {
    slug: slugify(title),
    branch,
    group,
    title,
    subtitle,
    duration: "20–25 min",
    intro,
    why,
    diagram: flow.map((item, index) => [
      ["🧩", "⚙️", "🔄", "🚀", "📦"][index % 5],
      item,
    ]),
    steps: flow.map(
      (item, index) =>
        `Step ${index + 1}: Understand ${item} and how it connects with the complete process.`
    ),
    example,
    code,
    output,
    task,
    quiz: {
      question,
      options,
      answer,
      explanation: `Correct! ${answer} is the correct answer. Remember this concept and try applying it in a practical project.`,
    },
  };
};

// ======================================================
// BRANCH 01 - CORE CONCEPTS
// ======================================================

const coreLessons = [
  {
    slug: "web-development-basics",
    branch: "Core Concepts",
    group: "Web Foundations",
    title: "Web Development Basics",
    subtitle: "Understand how websites work from the beginning.",
    duration: "15–20 min",
    intro:
      "Web development is the process of creating websites and web applications that people use through the internet.",
    why:
      "We use web development to create online shopping websites, learning platforms, social media, banking applications and many other digital services.",
    diagram: [
      ["👩‍💻", "User"],
      ["🌐", "Browser"],
      ["🖥️", "Server"],
      ["🗄️", "Database"],
    ],
    steps: [
      "You enter a website address in your browser.",
      "The browser sends a request to the server.",
      "The server processes the request.",
      "The server may get information from a database.",
      "The browser displays the website to you.",
    ],
    example:
      "When you open an online shopping website, you can see products, search for items and add products to your cart.",
    code: `<!DOCTYPE html>
<html>
<head>
  <title>My First Website</title>
</head>
<body>
  <h1>Hello World!</h1>
  <p>Welcome to my website.</p>
</body>
</html>`,
    output: "Hello World!\nWelcome to my website.",
    task:
      "Create a simple webpage with your name, a heading and a short introduction.",
    quiz: {
      question: "Which software is used to open and view websites?",
      options: ["Browser", "Database", "Compiler", "Keyboard"],
      answer: "Browser",
      explanation:
        "A browser displays websites. Chrome, Firefox and Edge are examples.",
    },
  },
  {
    slug: "html-css-and-javascript",
    branch: "Core Concepts",
    group: "Web Foundations",
    title: "HTML, CSS & JavaScript",
    subtitle:
      "Learn the three main building blocks of frontend development.",
    duration: "20–25 min",
    intro:
      "HTML, CSS and JavaScript are the three main technologies used to build the frontend of a website.",
    why:
      "Together they create a webpage that has structure, attractive design and interactive features.",
    diagram: [
      ["🧱", "HTML\nStructure"],
      ["🎨", "CSS\nDesign"],
      ["⚡", "JavaScript\nActions"],
      ["🌐", "Website"],
    ],
    steps: [
      "HTML creates headings, paragraphs, images and buttons.",
      "CSS adds colours, fonts, spacing and layouts.",
      "JavaScript responds when a user clicks or interacts.",
      "The browser combines these technologies to display a working webpage.",
    ],
    example:
      "On a shopping website, HTML creates the Add to Cart button, CSS styles it and JavaScript makes it respond to clicks.",
    code: `<!DOCTYPE html>
<html>
<head>
  <style>
    button {
      background: purple;
      color: white;
      padding: 12px;
    }
  </style>
</head>
<body>
  <h1>My Shop</h1>
  <button onclick="alert('Added!')">
    Add to Cart
  </button>
</body>
</html>`,
    output: "My Shop\n[ Add to Cart ]\nClick the button to see an alert.",
    task:
      "Create a webpage with a heading, a coloured button and a JavaScript click action.",
    quiz: {
      question:
        "Which technology adds colours and styling to a webpage?",
      options: ["HTML", "CSS", "JavaScript", "MongoDB"],
      answer: "CSS",
      explanation:
        "CSS controls colours, fonts, spacing, layouts and visual design.",
    },
  },
  {
    slug: "http-and-https",
    branch: "Core Concepts",
    group: "Web Foundations",
    title: "HTTP & HTTPS",
    subtitle: "Understand how browsers and servers communicate.",
    duration: "15–20 min",
    intro:
      "HTTP stands for HyperText Transfer Protocol. It defines how a browser and a web server exchange information.",
    why:
      "Websites need a common communication system to request pages, send information and receive responses.",
    diagram: [
      ["🌐", "Browser"],
      ["📨", "HTTP Request"],
      ["🖥️", "Web Server"],
      ["📩", "HTTP Response"],
    ],
    steps: [
      "The browser sends an HTTP request.",
      "The server receives and processes it.",
      "The server sends an HTTP response.",
      "The browser uses the response to show information.",
    ],
    example:
      "When you open a webpage, your browser sends a request to the website server. The server responds with webpage information.",
    code: `fetch("https://example.com")
  .then(response => {
    console.log(response.status);
    return response.text();
  })
  .then(data => console.log(data));`,
    output: "200\nWebsite response received (if the request succeeds).",
    task:
      "Identify the difference between an HTTP request and an HTTP response.",
    quiz: {
      question: "What is the main purpose of HTTPS?",
      options: [
        "To style a webpage",
        "To secure communication",
        "To create databases",
        "To write JavaScript",
      ],
      answer: "To secure communication",
      explanation:
        "HTTPS protects data exchanged between a browser and server using encryption.",
    },
  },
  {
    slug: "client-server-architecture",
    branch: "Core Concepts",
    group: "Architecture",
    title: "Client-Server Architecture",
    subtitle:
      "Understand how the frontend communicates with the backend.",
    duration: "20 min",
    intro:
      "Client-server architecture is a system where a client requests information or services and a server processes those requests.",
    why:
      "It helps websites separate the user interface from the logic and data processing that happen on the server.",
    diagram: [
      ["👩‍💻", "Client\nFrontend"],
      ["📨", "Request"],
      ["⚙️", "Server\nBackend"],
      ["🗄️", "Database"],
    ],
    steps: [
      "The client sends a request.",
      "The server receives the request.",
      "The server processes the required operation.",
      "The server may communicate with the database.",
      "The server returns a response to the client.",
    ],
    example:
      "When a student opens their dashboard, the frontend requests their course information from the backend, which retrieves it and returns the data.",
    code: `fetch("/api/courses")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  });`,
    output: `[
  { "name": "Frontend Development" },
  { "name": "Backend Development" }
]`,
    task:
      "Draw a simple diagram showing a browser, server and database.",
    quiz: {
      question: "Who processes the client's request?",
      options: ["Browser", "Server", "Keyboard", "CSS"],
      answer: "Server",
      explanation:
        "The server processes requests and sends responses to the client.",
    },
  },
  {
    slug: "restful-design-principles",
    branch: "Core Concepts",
    group: "Architecture",
    title: "RESTful Design Principles",
    subtitle: "Learn how applications communicate through APIs.",
    duration: "20–25 min",
    intro:
      "REST is a set of architectural principles used to design web APIs. An API allows different software applications to communicate.",
    why:
      "REST APIs help frontend applications communicate with backend services in a predictable way.",
    diagram: [
      ["💻", "Frontend"],
      ["📡", "API Request"],
      ["⚙️", "Backend"],
      ["📦", "JSON Response"],
    ],
    steps: [
      "The client selects a resource such as courses.",
      "It sends an HTTP method to an API endpoint.",
      "The server handles the request.",
      "The server returns a response, often in JSON format.",
    ],
    example:
      "A student dashboard can use an API to fetch available courses or submit an assignment.",
    code: `GET    /api/courses
POST   /api/courses
PUT    /api/courses/101
DELETE /api/courses/101`,
    output:
      "GET → Read data\nPOST → Create data\nPUT → Update data\nDELETE → Remove data",
    task:
      "Write down which HTTP method you would use to create a new course.",
    quiz: {
      question: "Which HTTP method is commonly used to retrieve data?",
      options: ["POST", "GET", "DELETE", "PATCH"],
      answer: "GET",
      explanation:
        "GET is used to request and retrieve information from a server.",
    },
  },
  {
    slug: "async-javascript-and-event-loop",
    branch: "Core Concepts",
    group: "Architecture",
    title: "Async JavaScript & Event Loop",
    subtitle:
      "Understand how JavaScript handles tasks without waiting for everything.",
    duration: "25 min",
    intro:
      "Asynchronous JavaScript allows certain operations, such as timers and network requests, to complete without blocking the main flow of JavaScript execution.",
    why:
      "Web applications need to remain responsive while waiting for data from servers or other time-consuming operations.",
    diagram: [
      ["🧠", "Call Stack"],
      ["🌐", "Web APIs"],
      ["📋", "Task Queues"],
      ["🔄", "Event Loop"],
    ],
    steps: [
      "JavaScript executes synchronous code in the Call Stack.",
      "Some asynchronous operations are handled by browser or runtime APIs.",
      "When completed, their callbacks become eligible to run.",
      "The Event Loop checks whether the Call Stack is empty.",
      "Eligible callbacks are placed on the Call Stack for execution.",
    ],
    example:
      "When a website loads data from an API, the user can continue interacting while the request is being processed.",
    code: `console.log("1. Start");

setTimeout(() => {
  console.log("2. Timer finished");
}, 1000);

console.log("3. End");`,
    output: `1. Start
3. End
2. Timer finished`,
    task: "Predict the output of the code before running it.",
    quiz: {
      question:
        "Which mechanism coordinates when queued callbacks can run?",
      options: ["CSS", "Event Loop", "HTML", "Database"],
      answer: "Event Loop",
      explanation:
        "The Event Loop coordinates asynchronous callbacks with the JavaScript Call Stack.",
    },
  },
  {
    slug: "json-and-data-handling",
    branch: "Core Concepts",
    group: "Data Fundamentals",
    title: "JSON & Data Handling",
    subtitle:
      "Learn how applications represent and exchange information.",
    duration: "20 min",
    intro:
      "JSON stands for JavaScript Object Notation. It is a lightweight text format used to store and exchange structured data.",
    why:
      "Frontend and backend applications commonly use JSON to exchange information through APIs.",
    diagram: [
      ["💻", "Frontend"],
      ["📨", "JSON Data"],
      ["⚙️", "Backend"],
      ["🗄️", "Database"],
    ],
    steps: [
      "An application creates structured data.",
      "The data is represented in JSON format.",
      "The application sends or receives the JSON.",
      "JavaScript can convert JSON text into an object and use its values.",
    ],
    example:
      "A student profile can contain a name, email and course information in JSON format.",
    code: `const student = {
  "name": "Sakshi",
  "course": "MERN Stack",
  "completed": false
};

console.log(student.name);`,
    output: "Sakshi",
    task:
      "Create a JSON object for a student with name, course and age fields.",
    quiz: {
      question: "Which format is commonly used to exchange API data?",
      options: ["JSON", "MP3", "PNG", "CSS"],
      answer: "JSON",
      explanation:
        "JSON is a common lightweight format for structured data exchange.",
    },
  },
  {
    slug: "data-modeling-and-schema-design",
    branch: "Core Concepts",
    group: "Data Fundamentals",
    title: "Data Modeling & Schema Design",
    subtitle:
      "Learn how application data is organised before storing it.",
    duration: "25 min",
    intro:
      "Data modeling is the process of planning how information will be organised, related and stored in a database. A schema describes the structure of that data.",
    why:
      "A clear data model helps applications store information consistently and retrieve it efficiently.",
    diagram: [
      ["👩‍🎓", "Student"],
      ["📚", "Course"],
      ["🔗", "Enrollment"],
      ["🗄️", "Database"],
    ],
    steps: [
      "Identify the information the application needs.",
      "Identify the entities, such as Student and Course.",
      "Decide what fields each entity should contain.",
      "Define how the entities are related.",
      "Create an appropriate database structure.",
    ],
    example:
      "A learning platform can store student details separately from course details and connect them through enrollment records.",
    code: `const studentSchema = {
  name: String,
  email: String,
  course: String,
  isActive: Boolean
};`,
    output: `Student
├── name
├── email
├── course
└── isActive`,
    task:
      "Design a simple student data model with at least four fields.",
    quiz: {
      question: "What does a database schema describe?",
      options: [
        "Website colours",
        "Data structure and fields",
        "Button animations",
        "Browser history",
      ],
      answer: "Data structure and fields",
      explanation:
        "A schema describes how data is organised, including fields and their data types.",
    },
  },
];

// ======================================================
// BRANCH 02 - REACT.JS
// ======================================================

const reactLessons = [
  makeLesson(
    "React.js", "React Fundamentals", "JSX & Virtual DOM",
    "Understand how React creates and updates UI.",
    "JSX lets us write HTML-like syntax inside JavaScript. The Virtual DOM is a lightweight representation of the UI that React uses to calculate updates.",
    "It makes building and updating interactive interfaces easier.",
    ["JSX", "React Elements", "Virtual DOM", "Real DOM"],
    "When a student's course progress changes, React updates the required part of the dashboard.",
    `const element = <h1>Welcome to 7CodeArena</h1>;

function App() {
  return element;
}`,
    "Welcome to 7CodeArena",
    "Create a JSX heading that displays your name.",
    "What does JSX allow us to write?",
    "HTML-like syntax in JavaScript"
  ),
  makeLesson(
    "React.js", "React Fundamentals", "Components & Props",
    "Build reusable parts of a React application.",
    "A component is a reusable piece of UI. Props are values passed from a parent component to a child component.",
    "Components keep applications organised and props allow components to display different information.",
    ["Parent Component", "Props", "Child Component", "Rendered UI"],
    "A CourseCard component can display different course names and progress values using props.",
    `function CourseCard({ title, progress }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{progress}% completed</p>
    </div>
  );
}

<CourseCard title="React" progress={60} />`,
    "React\n60% completed",
    "Create a reusable StudentCard component that receives a student name through props.",
    "What are props used for?",
    "Passing data to components"
  ),
  makeLesson(
    "React.js", "State & Hooks", "State Management",
    "Understand how React remembers changing data.",
    "State is data managed by a component. When state changes, React can render the updated UI.",
    "Applications need state for changing values such as counters, selected courses and user preferences.",
    ["Initial State", "User Action", "State Update", "UI Re-render"],
    "When a student marks a lesson complete, the completion count changes.",
    `const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  Completed: {count}
</button>`,
    "Completed: 0\nAfter click: Completed: 1",
    "Create a counter with an increment button.",
    "What happens when React state changes?",
    "React updates the UI"
  ),
  makeLesson(
    "React.js", "State & Hooks", "Hooks: useState & useEffect",
    "Manage component state and side effects.",
    "Hooks are React functions that let function components use features such as state and lifecycle-related behaviour.",
    "useState manages changing values. useEffect is used to synchronise with external systems, such as fetching data.",
    ["Component", "useState / useEffect", "State or Side Effect", "UI"],
    "A dashboard can fetch course information when its component loads.",
    `const [courses, setCourses] = useState([]);

useEffect(() => {
  fetch("/api/courses")
    .then(res => res.json())
    .then(data => setCourses(data));
}, []);`,
    "Course data is loaded and stored in state.",
    "Create a counter using useState and display its value.",
    "Which Hook manages component state?",
    "useState"
  ),
  makeLesson(
    "React.js", "State & Hooks", "Context API",
    "Share data across components without passing props repeatedly.",
    "Context API allows components to access shared values from a common context provider.",
    "It is useful for shared information such as themes, language settings and logged-in user data.",
    ["Context", "Provider", "Child Components", "Shared Data"],
    "A theme provider can make the selected light or dark theme available throughout the application.",
    `const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Dashboard />
    </ThemeContext.Provider>
  );
}`,
    "Child components can access the shared theme value.",
    "Create a ThemeContext that shares a theme value.",
    "What is the main purpose of Context API?",
    "Sharing data across components"
  ),
  makeLesson(
    "React.js", "Application Development", "React Router",
    "Navigate between pages without full page reloads.",
    "React Router is a routing library used to display different components for different application URLs.",
    "It helps create multi-page experiences in a single-page React application.",
    ["URL", "Router", "Matching Route", "Page Component"],
    "Clicking Learning Centre can navigate a student to the learning page.",
    `import { BrowserRouter, Routes, Route } from "react-router-dom";

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/learning" element={<Learning />} />
  </Routes>
</BrowserRouter>`,
    "/ → Dashboard\n/learning → Learning",
    "Create a route for a Practice page.",
    "Which component defines routes in React Router?",
    "Route"
  ),
  makeLesson(
    "React.js", "Application Development", "Forms & Validation",
    "Collect and check information entered by users.",
    "React forms collect user input. Validation checks whether the entered information follows required rules.",
    "Validation helps prevent incomplete or incorrect information from being submitted.",
    ["User Input", "Form State", "Validation", "Submit"],
    "A course application form can check whether the student's name and email are entered.",
    `function Form() {
  const [name, setName] = useState("");

  return (
    <form onSubmit={e => {
      e.preventDefault();
      alert(name);
    }}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button>Submit</button>
    </form>
  );
}`,
    "The entered name is displayed after submission.",
    "Build a form that accepts a student's name and checks that it is not empty.",
    "Why do we validate forms?",
    "To check user input"
  ),
  makeLesson(
    "React.js", "Application Development", "Redux Toolkit",
    "Manage shared application state centrally.",
    "Redux Toolkit is the recommended way to write Redux logic. It provides tools for creating a store, slices and actions.",
    "It helps manage complex shared state across many components.",
    ["Component", "Dispatch Action", "Reducer", "Store Update"],
    "A shopping cart can use Redux to share cart items across the header, product page and checkout.",
    `import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { count: 0 },
  reducers: {
    addItem: state => {
      state.count += 1;
    }
  }
});`,
    "The cart count increases when addItem is dispatched.",
    "Create a Redux slice with a counter and an increment action.",
    "What stores the central Redux application state?",
    "Store"
  ),
];

// ======================================================
// BRANCH 03 - NODE.JS & EXPRESS.JS
// ======================================================

const nodeLessons = [
  makeLesson(
    "Node.js & Express.js", "Node.js Fundamentals", "Node.js Runtime & V8 Engine",
    "Understand how JavaScript runs outside the browser.",
    "Node.js is a JavaScript runtime that allows JavaScript to run outside the browser. It uses Google's V8 engine to execute JavaScript.",
    "Developers use Node.js to build backend services, APIs and command-line tools.",
    ["JavaScript Code", "Node.js Runtime", "V8 Engine", "Execution"],
    "A Node.js server can receive requests from a React application.",
    `console.log("Hello from Node.js");

// Run with:
// node app.js`,
    "Hello from Node.js",
    "Create an app.js file and run a console.log statement using Node.js.",
    "Which engine executes JavaScript in Node.js?",
    "V8 Engine"
  ),
  makeLesson(
    "Node.js & Express.js", "Node.js Fundamentals", "NPM & Package Management",
    "Install and manage reusable JavaScript packages.",
    "NPM is a package manager commonly used with Node.js. It helps developers install and manage project dependencies.",
    "Packages provide ready-made tools so developers do not need to build everything from scratch.",
    ["Project", "package.json", "NPM", "Dependencies"],
    "A React project can install Express or Mongoose as dependencies.",
    `npm init -y
npm install express
npm install mongoose`,
    "Packages are installed and recorded in package.json.",
    "Create a Node.js project and install Express.",
    "Which file lists project dependencies?",
    "package.json"
  ),
  makeLesson(
    "Node.js & Express.js", "Node.js Fundamentals", "Async Patterns & Event Loop",
    "Handle operations that take time.",
    "Node.js supports asynchronous programming through callbacks, promises and async/await. The event loop coordinates asynchronous operations.",
    "It allows servers to handle many operations without blocking while waiting for tasks such as database queries.",
    ["Request", "Async Operation", "Completion", "Callback / Promise"],
    "A backend can query MongoDB while continuing to handle other incoming requests.",
    `async function getCourse() {
  const course = await fetchCourse();
  console.log(course);
}

getCourse();`,
    "The course is printed after fetchCourse resolves.",
    "Write an async function that waits for a Promise.",
    "Which keyword waits for a Promise inside an async function?",
    "await"
  ),
  makeLesson(
    "Node.js & Express.js", "Express Framework", "HTTP Methods",
    "Understand the actions used in API requests.",
    "HTTP methods describe what action a client wants to perform on a resource.",
    "Backend APIs use methods to read, create, update and delete data.",
    ["Client Request", "HTTP Method", "API Endpoint", "Server Action"],
    "A student dashboard uses GET to retrieve courses and POST to submit an assignment.",
    `GET    /api/courses
POST   /api/courses
PUT    /api/courses/1
PATCH  /api/courses/1
DELETE /api/courses/1`,
    "GET: Read\nPOST: Create\nPUT/PATCH: Update\nDELETE: Remove",
    "Choose the correct HTTP method for deleting a course.",
    "Which method is normally used to create a resource?",
    "POST"
  ),
  makeLesson(
    "Node.js & Express.js", "Express Framework", "Middleware Architecture",
    "Understand how Express processes requests in steps.",
    "Middleware functions run during the request-response cycle. They can inspect requests, modify them, end responses or pass control onward.",
    "Middleware is useful for logging, authentication, validation and error handling.",
    ["Request", "Middleware 1", "Middleware 2", "Route Handler"],
    "A logging middleware can record every request received by the backend.",
    `const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});`,
    "GET /api/courses",
    "Create middleware that logs the URL of each request.",
    "Which function passes control to the next middleware?",
    "next()"
  ),
  makeLesson(
    "Node.js & Express.js", "Express Framework", "Routing & Controllers",
    "Organise API endpoints and application logic.",
    "Routes define the API endpoints. Controllers contain the functions that handle the requests and prepare responses.",
    "Separating routes and controllers keeps backend code organised and easier to maintain.",
    ["Client", "Route", "Controller", "Database"],
    "A /api/courses route can call a course controller to retrieve course records.",
    `// courseRoutes.js
router.get("/", getCourses);

// courseController.js
const getCourses = async (req, res) => {
  res.json({ message: "Courses loaded" });
};`,
    '{ "message": "Courses loaded" }',
    "Create a GET route that calls a controller function.",
    "Where is request-handling logic commonly written?",
    "Controller"
  ),
  makeLesson(
    "Node.js & Express.js", "Express Framework", "Request Parsing",
    "Read information sent by the client.",
    "Request parsing means reading data from an incoming HTTP request, such as JSON bodies, URL parameters and query strings.",
    "A backend needs to understand the information sent by frontend forms and API requests.",
    ["Client Data", "HTTP Request", "Parser", "req.body / req.query"],
    "A registration form sends a JSON body containing a student's name and email.",
    `app.use(express.json());

app.post("/api/students", (req, res) => {
  console.log(req.body);
  res.json({ received: true });
});`,
    "The server can access the submitted JSON through req.body.",
    "Create an endpoint that reads a name from req.body.",
    "Which Express property contains parsed JSON body data?",
    "req.body"
  ),
  makeLesson(
    "Node.js & Express.js", "Backend Security", "Authentication & Authorization",
    "Understand identity checking and access permissions.",
    "Authentication checks who a user is. Authorization checks what that user is allowed to access.",
    "Applications use these concepts to protect private pages, APIs and user information.",
    ["User Login", "Authentication", "Permission Check", "Protected Resource"],
    "A student may view their courses, while an admin may also manage all courses.",
    `if (!user) {
  return res.status(401).json({
    message: "Not authenticated"
  });
}

if (user.role !== "admin") {
  return res.status(403).json({
    message: "Access denied"
  });
}`,
    "401: Not authenticated\n403: Access denied",
    "Explain the difference between authentication and authorization using a student dashboard.",
    "Which concept checks what a user is allowed to do?",
    "Authorization"
  ),
  makeLesson(
    "Node.js & Express.js", "Backend Security", "Error Handling",
    "Handle failures without crashing the application.",
    "Error handling is the process of detecting and responding to unexpected problems in an application.",
    "It helps APIs return useful error messages and keeps applications easier to debug.",
    ["Request", "Error Occurs", "Error Handler", "Error Response"],
    "If a requested course does not exist, the API can return a 404 response.",
    `app.get("/api/course", (req, res) => {
  try {
    throw new Error("Course not found");
  } catch (error) {
    res.status(404).json({
      message: error.message
    });
  }
});`,
    '{ "message": "Course not found" }',
    "Write a try/catch block that handles an invalid operation.",
    "Which status code means a resource was not found?",
    "404"
  ),
  makeLesson(
    "Node.js & Express.js", "Backend Security", "CORS & Security",
    "Control cross-origin requests to your backend.",
    "CORS is a browser security mechanism that controls whether a webpage from one origin can access resources from another origin.",
    "It allows a backend to specify which frontend origins may access its resources.",
    ["Frontend Origin", "Browser CORS Check", "Server Headers", "Access Decision"],
    "A React app running on localhost:5173 may need permission to call an API on localhost:5000.",
    `const cors = require("cors");

app.use(cors({
  origin: "http://localhost:5173"
}));`,
    "The configured frontend origin is allowed by this CORS policy.",
    "Configure Express CORS for your local React frontend.",
    "What does CORS control?",
    "Cross-origin browser access"
  ),
  makeLesson(
    "Node.js & Express.js", "Backend Security", "Rate Limiting",
    "Limit repeated requests to protect APIs.",
    "Rate limiting controls how many requests a client can make during a specific time period.",
    "It helps reduce abuse, excessive traffic and some automated attacks.",
    ["Client Requests", "Request Counter", "Limit Check", "Allow or Block"],
    "A login API can limit repeated attempts from the same client.",
    `const rateLimit = require("express-rate-limit");

app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
}));`,
    "A client exceeding the configured limit receives a rate-limit response.",
    "Explain why a login API should limit repeated requests.",
    "What does rate limiting restrict?",
    "Requests within a time period"
  ),
];

// ======================================================
// BRANCH 04 - MONGODB
// ======================================================

const mongoLessons = [
  makeLesson(
    "MongoDB", "Database Fundamentals", "NoSQL Fundamentals",
    "Understand flexible, non-relational databases.",
    "NoSQL databases store data using models such as documents, key-value pairs, wide columns or graphs.",
    "They can be useful when applications need flexible data structures and particular scaling patterns.",
    ["Application", "NoSQL Database", "Collections", "Documents"],
    "A learning platform can store student profiles as MongoDB documents.",
    `{
  name: "Sakshi",
  course: "MERN Stack",
  skills: ["HTML", "React", "Node.js"]
}`,
    "One document containing student information.",
    "Write a sample student document with three fields.",
    "MongoDB is commonly classified as which database type?",
    "NoSQL document database"
  ),
  makeLesson(
    "MongoDB", "Database Fundamentals", "BSON & Document Modeling",
    "Understand how MongoDB represents documents.",
    "BSON is a binary representation of JSON-like documents. MongoDB uses BSON to store documents and supports additional data types.",
    "Document modeling helps organise related application information in a useful structure.",
    ["Application Data", "BSON Document", "Collection", "MongoDB"],
    "A course document can contain a title, description and an array of lessons.",
    `{
  title: "React Basics",
  lessons: [
    "JSX",
    "Components",
    "Hooks"
  ],
  active: true
}`,
    "One course document containing an embedded lessons array.",
    "Design a MongoDB document for a course with title and lessons.",
    "What format does MongoDB use internally for documents?",
    "BSON"
  ),
  makeLesson(
    "MongoDB", "Database Fundamentals", "CRUD Operations",
    "Create, read, update and delete database records.",
    "CRUD stands for Create, Read, Update and Delete. These are the basic operations used to manage data.",
    "Almost every application needs to add, display, modify and remove records.",
    ["Create", "Read", "Update", "Delete"],
    "A student can enrol in a course, view it, update profile information and remove an enrolment.",
    `db.students.insertOne({ name: "Sakshi" });

db.students.find();

db.students.updateOne(
  { name: "Sakshi" },
  { $set: { active: true } }
);

db.students.deleteOne({ name: "Sakshi" });`,
    "A student record is created, read, updated and deleted.",
    "Write a MongoDB command to find all students.",
    "What does CRUD stand for?",
    "Create, Read, Update, Delete"
  ),
  makeLesson(
    "MongoDB", "MongoDB Development", "Mongoose ODM",
    "Connect Node.js applications with MongoDB using Mongoose.",
    "Mongoose is an Object Data Modeling library for MongoDB and Node.js. It provides schemas, models and query helpers.",
    "It helps developers define data structures and work with MongoDB from JavaScript.",
    ["Node.js", "Mongoose Model", "MongoDB Driver", "MongoDB"],
    "A backend can use a Student model to create and retrieve student records.",
    `const mongoose = require("mongoose");

const Student = mongoose.model(
  "Student",
  new mongoose.Schema({
    name: String,
    email: String
  })
);`,
    "Student model is created from a schema.",
    "Create a Mongoose model with name and email fields.",
    "What does Mongoose provide for MongoDB applications?",
    "Schemas and models"
  ),
  makeLesson(
    "MongoDB", "MongoDB Development", "Schema Validation",
    "Keep stored data consistent and valid.",
    "Schema validation defines rules that data must follow before it is accepted.",
    "It prevents invalid or incomplete information from being stored.",
    ["Input Data", "Schema Rules", "Validation", "Save or Reject"],
    "A student email field can be required and must contain a valid email address.",
    `const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  }
});`,
    "Documents must satisfy the schema rules before validation succeeds.",
    "Add a required age field to a Mongoose schema.",
    "What is the purpose of schema validation?",
    "Checking data against defined rules"
  ),
  makeLesson(
    "MongoDB", "MongoDB Development", "Aggregation Framework",
    "Process and analyse MongoDB data.",
    "MongoDB aggregation processes documents through a pipeline of stages to filter, group and transform data.",
    "It helps create reports, summaries and calculated results from stored information.",
    ["Documents", "$match", "$group", "$sort", "Result"],
    "A training dashboard can count how many students are enrolled in each course.",
    `db.enrollments.aggregate([
  {
    $group: {
      _id: "$course",
      total: { $sum: 1 }
    }
  }
]);`,
    "A grouped result showing the total enrolments for each course.",
    "Write an aggregation that groups students by course.",
    "Which stage is commonly used to group documents?",
    "$group"
  ),
  makeLesson(
    "MongoDB", "Database Management", "Indexing & Performance",
    "Make database queries more efficient.",
    "An index is a data structure that helps MongoDB find documents more efficiently without scanning every document.",
    "Indexes can improve query speed, although they also use storage and add work to writes.",
    ["Query", "Index Lookup", "Matching Documents", "Result"],
    "A frequently searched student email field may benefit from an index.",
    `db.students.createIndex({
  email: 1
});

db.students.find({
  email: "student@example.com"
});`,
    "MongoDB can use the email index for matching queries.",
    "Create an ascending index on the name field.",
    "What is the main purpose of an index?",
    "Improve query performance"
  ),
  makeLesson(
    "MongoDB", "Database Management", "Replication & Sharding",
    "Understand availability and horizontal scaling.",
    "Replication maintains multiple copies of data. Sharding distributes data across multiple servers.",
    "These techniques help databases improve availability and handle larger workloads.",
    ["Application", "MongoDB Cluster", "Replica Sets / Shards", "Data"],
    "A large platform can distribute data across shards and use replicas for availability.",
    `// Example replica-set connection concept
mongodb://host1,host2,host3/app?replicaSet=rs0`,
    "A replica-set connection can discover and use replica-set members.",
    "Explain one difference between replication and sharding.",
    "Which technique distributes data across multiple shards?",
    "Sharding"
  ),
  makeLesson(
    "MongoDB", "Database Management", "MongoDB Atlas & Cloud DB",
    "Host and manage MongoDB databases in the cloud.",
    "MongoDB Atlas is a cloud database service for deploying and managing MongoDB databases.",
    "It allows applications to access databases without maintaining database servers manually.",
    ["Application", "Connection URI", "MongoDB Atlas", "Cloud Database"],
    "A deployed MERN application can connect to an Atlas cluster using a secure connection string.",
    `mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Database connected"))
  .catch(error => console.log(error));`,
    "Database connected (when the URI and network access are valid).",
    "Explain why a database connection string should be stored in an environment variable.",
    "What is MongoDB Atlas?",
    "A cloud database service"
  ),
];

// ======================================================
// BRANCH 05 - DEVOPS & DEPLOYMENT
// ======================================================

const devopsLessons = [
  makeLesson(
    "DevOps & Deployment", "Developer Tools", "Git & GitHub",
    "Track code changes and collaborate with developers.",
    "Git is a version control system. GitHub is an online platform for hosting Git repositories and collaborating on code.",
    "They help developers track changes, work in teams and maintain project history.",
    ["Code Changes", "Git Commit", "Git Repository", "GitHub"],
    "A developer pushes a Training Ground project to GitHub so teammates can review it.",
    `git init
git add .
git commit -m "Initial project"
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main`,
    "The local project is committed and pushed to the remote repository.",
    "Create a Git repository and make your first commit.",
    "Which tool tracks changes in source code?",
    "Git"
  ),
  makeLesson(
    "DevOps & Deployment", "Developer Tools", "TypeScript",
    "Add static types to JavaScript.",
    "TypeScript is a programming language built on JavaScript that adds a type system and compiles to JavaScript.",
    "Types can help catch certain mistakes earlier and improve code editor support.",
    ["TypeScript Code", "Type Checking", "Compiler", "JavaScript"],
    "A function can require a number instead of accidentally receiving a text value.",
    `function add(a: number, b: number): number {
  return a + b;
}

console.log(add(10, 20));`,
    "30",
    "Write a TypeScript function that accepts a student's name as a string.",
    "What does TypeScript add to JavaScript?",
    "Static typing"
  ),
  makeLesson(
    "DevOps & Deployment", "Deployment", "Docker & Containerization",
    "Package applications with their environment.",
    "Docker is a platform for building and running containers. Containers package an application and its dependencies.",
    "They help applications run more consistently across development and deployment environments.",
    ["Application", "Docker Image", "Container", "Running Service"],
    "A Node.js API can be packaged in a Docker image and run in a container.",
    `FROM node:20
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]`,
    "A Docker image can be built from this Dockerfile.",
    "Identify what each main Dockerfile instruction does.",
    "What is created from a Docker image when it runs?",
    "Container"
  ),
  makeLesson(
    "DevOps & Deployment", "Deployment", "CI/CD Pipelines",
    "Automate testing and application delivery.",
    "Continuous Integration and Continuous Delivery or Deployment use automated workflows to build, test and release software.",
    "Automation helps teams detect problems early and deliver updates more consistently.",
    ["Code Push", "Build", "Test", "Deploy"],
    "When code is pushed to GitHub, a workflow can run tests and deploy the application.",
    `name: Node CI

on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm install
      - run: npm test`,
    "The workflow installs dependencies and runs the test script after a push.",
    "Describe the steps in a basic CI pipeline.",
    "What is the purpose of CI?",
    "Automatically integrate and test code changes"
  ),
  makeLesson(
    "DevOps & Deployment", "Deployment", "Deployment: Vercel, Render & AWS",
    "Make your application available online.",
    "Deployment is the process of making an application run in an environment where users can access it.",
    "A finished application needs hosting for its frontend, backend and database connections.",
    ["Project Code", "Build", "Hosting Platform", "Live Application"],
    "A React frontend can be deployed to Vercel and an Express API can be deployed to Render or AWS.",
    `npm run build

// Configure the hosting platform with:
// Build command: npm run build
// Output directory: dist`,
    "The production frontend build is created in the dist folder.",
    "Identify which folder your Vite frontend produces after a production build.",
    "What is deployment?",
    "Making an application available to users"
  ),
  makeLesson(
    "DevOps & Deployment", "Production", "Monitoring & Logging",
    "Observe application health and behaviour.",
    "Logging records application events. Monitoring tracks system health, performance and availability.",
    "They help developers detect failures and understand problems in production.",
    ["Application", "Logs & Metrics", "Monitoring Tools", "Alerts"],
    "A backend can log API errors and monitor response times.",
    `console.log("Server started");

console.error("Database connection failed");`,
    "Normal events and errors are written to the application logs.",
    "Write one useful log message for a successful database connection.",
    "What do logs help developers understand?",
    "Application events and errors"
  ),
  makeLesson(
    "DevOps & Deployment", "Production", "Security Best Practices",
    "Protect applications and user information.",
    "Security best practices are techniques used to reduce vulnerabilities and protect application data.",
    "Applications handle user information, credentials and important business data that must be protected.",
    ["Secure Input", "Validate Data", "Protect Secrets", "Secure Application"],
    "A backend should validate input, hash passwords and keep secret keys out of source code.",
    `require("dotenv").config();

const secret = process.env.JWT_SECRET;`,
    "The secret is read from an environment variable.",
    "List three ways to improve the security of a MERN application.",
    "Where should private application secrets be stored?",
    "Environment variables or a secrets manager"
  ),
  makeLesson(
    "DevOps & Deployment", "Production", "Database Migration",
    "Manage changes to database structure safely.",
    "A database migration is a controlled change to a database structure or data.",
    "Applications evolve, and database changes need to be managed consistently across environments.",
    ["Schema Change", "Migration Script", "Database Update", "Verification"],
    "A project may add a new status field to existing course records.",
    `db.courses.updateMany(
  {},
  { $set: { status: "active" } }
);`,
    "Existing course documents receive a status field.",
    "Plan a safe migration for adding a required field to existing records.",
    "Why are migrations used?",
    "To manage database changes"
  ),
];

// ======================================================
// BRANCH 06 - ADVANCED TOPICS
// ======================================================

const advancedLessons = [
  makeLesson(
    "Advanced Topics", "Advanced Architecture", "Microservices",
    "Divide a large application into smaller services.",
    "Microservices architecture structures an application as a collection of independently deployable services.",
    "It can help large teams develop and scale different parts of a system independently.",
    ["Client", "API Gateway", "User Service", "Course Service"],
    "A large learning platform may separate user management, courses and payments into different services.",
    `// Example service endpoints
GET /api/users
GET /api/courses
POST /api/payments`,
    "Different services handle different business responsibilities.",
    "Divide a learning platform into three possible services.",
    "What is a key idea behind microservices?",
    "Small independently deployable services"
  ),
  makeLesson(
    "Advanced Topics", "Advanced Architecture", "GraphQL APIs",
    "Request exactly the data your application needs.",
    "GraphQL is a query language for APIs and a runtime for fulfilling those queries.",
    "Clients can request specific fields and related data through a defined schema.",
    ["Client Query", "GraphQL Server", "Resolver", "Requested Data"],
    "A dashboard can request a student's name and enrolled course titles in one GraphQL query.",
    `query {
  student(id: "1") {
    name
    courses {
      title
    }
  }
}`,
    "Only the requested student name and course titles are returned.",
    "Write a GraphQL query requesting a course title and description.",
    "What does a GraphQL client send to request data?",
    "Query"
  ),
  makeLesson(
    "Advanced Topics", "Advanced Architecture", "Server-Side Rendering",
    "Understand how HTML can be rendered on a server.",
    "Server-side rendering generates HTML on the server and sends it to the browser.",
    "It can improve initial content delivery and help search engines discover page content.",
    ["Browser Request", "Server Rendering", "HTML Response", "Hydration"],
    "A course information page can arrive with its main content already rendered.",
    `export default function Page() {
  return <h1>Available Courses</h1>;
}`,
    "The server sends HTML containing the page heading.",
    "Explain one difference between server-side rendering and client-side rendering.",
    "Where is HTML generated in server-side rendering?",
    "On the server"
  ),
  makeLesson(
    "Advanced Topics", "Performance", "Performance Optimization",
    "Make applications faster and more efficient.",
    "Performance optimization improves how quickly and efficiently an application loads and responds.",
    "Users expect pages to load quickly and interactions to feel responsive.",
    ["Measure", "Find Bottleneck", "Optimize", "Measure Again"],
    "A React page can avoid unnecessary re-renders and load images efficiently.",
    `import { memo } from "react";

const CourseCard = memo(function CourseCard({ title }) {
  return <h2>{title}</h2>;
});`,
    "The memoized component can skip some unnecessary re-renders when its props are unchanged.",
    "Identify one slow part of a webpage and suggest an improvement.",
    "What should developers do before optimizing performance?",
    "Measure performance"
  ),
  makeLesson(
    "Advanced Topics", "Performance", "Caching Strategies",
    "Reuse stored results to reduce repeated work.",
    "Caching stores frequently used data temporarily so it can be accessed faster later.",
    "It can reduce response times and repeated database or network work.",
    ["Request", "Cache Check", "Cache Hit or Miss", "Response"],
    "A course catalogue can cache frequently requested course information.",
    `const cache = new Map();

function getCourse(id) {
  if (cache.has(id)) return cache.get(id);

  const course = { id, title: "React Basics" };
  cache.set(id, course);
  return course;
}`,
    "A repeated request for the same ID can reuse the cached value.",
    "Explain what happens when a cache hit occurs.",
    "What is a cache hit?",
    "Requested data is found in the cache"
  ),
  makeLesson(
    "Advanced Topics", "Performance", "Scalable Application Design",
    "Design applications that can handle growth.",
    "Scalable design helps an application handle increasing users, requests and data without unacceptable performance loss.",
    "Successful applications need to support growth while remaining reliable.",
    ["More Users", "More Requests", "Scaling Resources", "Reliable Service"],
    "A learning platform may add backend instances when the number of students increases.",
    `Client
  -> Load Balancer
      -> API Server 1
      -> API Server 2`,
    "Requests can be distributed across multiple API servers.",
    "Draw a simple diagram showing a load balancer and two backend servers.",
    "What does scalability help an application handle?",
    "Increasing workload"
  ),
  makeLesson(
    "Advanced Topics", "Quality", "Testing & Debugging",
    "Find problems and verify application behaviour.",
    "Testing checks whether software behaves as expected. Debugging investigates and fixes problems.",
    "They help developers identify defects before and after an application is released.",
    ["Write Code", "Run Tests", "Find Failure", "Debug and Fix"],
    "A developer tests whether a course enrolment function correctly saves a student's enrolment.",
    `function add(a, b) {
  return a + b;
}

console.assert(add(2, 3) === 5);`,
    "No assertion failure occurs when the result is 5.",
    "Write a test for a function that checks whether a number is positive.",
    "What is debugging?",
    "Finding and fixing code problems"
  ),
  makeLesson(
    "Advanced Topics", "Quality", "API Testing",
    "Verify backend endpoints and responses.",
    "API testing checks whether API endpoints return the expected status codes, data and behaviour.",
    "It helps ensure that the frontend can depend on reliable backend services.",
    ["API Request", "Endpoint", "Response", "Verify Result"],
    "A developer can test GET /api/courses and check whether it returns a successful response.",
    `expect(response.status).toBe(200);
expect(response.body).toHaveProperty("courses");`,
    "The test passes when the response has status 200 and a courses property.",
    "Write down two things you would check when testing a login API.",
    "What does API testing verify?",
    "API requests and responses"
  ),
  makeLesson(
    "Advanced Topics", "Quality", "Code Quality",
    "Write readable, maintainable and consistent code.",
    "Code quality describes how understandable, reliable, maintainable and consistent source code is.",
    "Good code quality makes it easier for teams to fix bugs and add features.",
    ["Readable Code", "Review", "Refactoring", "Maintainable Project"],
    "A developer can split a large backend file into smaller route, controller and service files.",
    `function calculateCourseProgress(completed, total) {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}`,
    "The function returns course completion as a percentage.",
    "Refactor a long function into two smaller functions.",
    "What is one benefit of readable code?",
    "Easier maintenance"
  ),
];

// ======================================================
// BRANCH 07 - SOFT SKILLS & WORKFLOWS
// ======================================================

const softLessons = [
  makeLesson(
    "Soft Skills & Workflows", "Professional Skills", "Agile & Scrum",
    "Understand iterative software development.",
    "Agile is an approach to software development that values collaboration and responding to change. Scrum is a framework used to organise work in iterations called sprints.",
    "Teams can deliver work in smaller steps and regularly review progress.",
    ["Product Backlog", "Sprint Planning", "Sprint Work", "Review"],
    "A team can plan a two-week sprint to build the Training Ground course page.",
    `Sprint Goal:
Build the course listing page

Tasks:
1. Create UI
2. Connect API
3. Test page`,
    "The team works towards a clear sprint goal.",
    "Write three tasks for a one-week development sprint.",
    "What is a sprint in Scrum?",
    "A time-boxed period of work"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Professional Skills", "Team Collaboration",
    "Work effectively with other developers.",
    "Team collaboration means working together, sharing information and coordinating tasks to achieve a common goal.",
    "Software projects often require developers, testers and designers to work together.",
    ["Team Goal", "Task Sharing", "Communication", "Combined Result"],
    "One developer can build the React UI while another develops the API.",
    `Team Tasks:
Frontend -> React dashboard
Backend  -> Express API
Database -> MongoDB models
Integration -> Connect modules`,
    "Separate tasks combine into one working application.",
    "Divide a student dashboard project into three team responsibilities.",
    "What helps a development team work effectively?",
    "Clear communication and coordination"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Professional Skills", "Communication Skills",
    "Explain ideas clearly and professionally.",
    "Communication skills help developers share ideas, explain problems and understand feedback.",
    "Technical work often involves discussions with teammates, mentors and clients.",
    ["Listen", "Understand", "Explain Clearly", "Confirm"],
    "A developer explains an API error to a teammate with the endpoint, error message and steps to reproduce it.",
    `Bug Report:
Issue: Course page is not loading
Expected: Course list appears
Actual: API returns an error
Steps: Open Learning page`,
    "The team receives clear information to investigate the issue.",
    "Write a short and clear message reporting a software bug.",
    "What makes technical communication useful?",
    "Clear and specific information"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Workflows", "Problem Solving",
    "Break difficult technical problems into smaller steps.",
    "Problem solving is the process of understanding an issue, exploring possible solutions and testing the best approach.",
    "Developers regularly face errors, unexpected behaviour and new requirements.",
    ["Understand Problem", "Break It Down", "Find Solution", "Test Solution"],
    "If a dashboard is blank, check the console, route, imports and API response step by step.",
    `Debugging Checklist:
1. Reproduce the issue
2. Read the error
3. Find the cause
4. Apply a fix
5. Test again`,
    "A structured approach helps locate the actual problem.",
    "Write five steps to investigate a blank React page.",
    "What should you do before choosing a solution?",
    "Understand the problem"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Workflows", "Code Review",
    "Review code to improve quality and share knowledge.",
    "Code review is the process of examining another developer's changes before or after they are merged.",
    "Reviews can identify defects, improve readability and help team members learn.",
    ["Code Change", "Pull Request", "Review Feedback", "Merge"],
    "A teammate reviews a pull request that adds a new course API endpoint.",
    `Review Checklist:
- Is the code readable?
- Are errors handled?
- Are inputs validated?
- Are tests included?`,
    "Review feedback helps improve the proposed code changes.",
    "Review a small function and identify one possible improvement.",
    "What is the purpose of code review?",
    "Improve code quality and catch issues"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Workflows", "Technical Documentation",
    "Explain how software works and how to use it.",
    "Technical documentation records information about software, APIs, setup instructions and system behaviour.",
    "It helps developers understand, maintain and use a project.",
    ["Project Information", "Write Instructions", "Review", "Documentation"],
    "A README can explain how to install dependencies and run the MERN project.",
    `# Project Setup

1. Clone the repository
2. Install dependencies
3. Configure environment variables
4. Start the backend
5. Start the frontend`,
    "A new developer can follow the instructions to run the project.",
    "Write a short README setup guide for your React project.",
    "Which file commonly contains project setup instructions?",
    "README.md"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Career Growth", "Portfolio Building",
    "Showcase your skills and projects.",
    "A developer portfolio presents projects, skills and professional information to potential employers or clients.",
    "It provides evidence of practical work beyond a list of technologies.",
    ["Projects", "Descriptions", "Live Demos", "Portfolio"],
    "A MERN developer can showcase a learning platform with screenshots, GitHub code and a live demo.",
    `Project: 7CodeArena Training Ground

Tech Stack:
React, Node.js, Express, MongoDB

Include:
- Project overview
- Screenshots
- Features
- GitHub link`,
    "A structured project entry for a developer portfolio.",
    "Write a short description of one project you have built.",
    "What should a strong project portfolio demonstrate?",
    "Practical skills and projects"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Career Growth", "Interview Preparation",
    "Prepare to explain your skills and solve problems.",
    "Interview preparation includes revising technical concepts, practising coding questions and learning to explain project decisions.",
    "It helps candidates communicate their knowledge and demonstrate problem-solving ability.",
    ["Learn Concepts", "Practice Questions", "Mock Interview", "Feedback"],
    "Prepare to explain how React communicates with an Express backend in your MERN project.",
    `Practice Answer Structure:

1. Define the concept
2. Explain how it works
3. Give a real example
4. Mention where you used it`,
    "A clear and structured technical answer.",
    "Explain the MERN stack in your own words in four steps.",
    "What is useful when answering technical interview questions?",
    "Clear explanation with examples"
  ),
  makeLesson(
    "Soft Skills & Workflows", "Career Growth", "Professional Development",
    "Keep improving your skills throughout your career.",
    "Professional development is the continuous process of improving technical knowledge, workplace skills and career abilities.",
    "Technology changes frequently, so developers need to keep learning and adapting.",
    ["Set Goals", "Learn Skills", "Apply Knowledge", "Review Progress"],
    "A frontend developer can learn backend development and gradually grow into a full-stack role.",
    `Monthly Growth Plan:

Week 1: Learn a concept
Week 2: Build a small feature
Week 3: Improve a project
Week 4: Review and reflect`,
    "A repeatable plan for continuous improvement.",
    "Create a learning goal for the next 30 days.",
    "What is professional development?",
    "Continuous career and skill improvement"
  ),
];

// ======================================================
// COMPLETE LESSON COLLECTION
// ======================================================

const lessons = [
  ...coreLessons,
  ...reactLessons,
  ...nodeLessons,
  ...mongoLessons,
  ...devopsLessons,
  ...advancedLessons,
  ...softLessons,
];

// ======================================================
// MAIN COMPONENT
// ======================================================

export default function TopicLearning() {
  const navigate = useNavigate();
  const location = useLocation();
  const { topicId } = useParams();

  const topicIndex = lessons.findIndex(
    (item) => item.slug === topicId
  );

  const lesson =
    topicIndex >= 0 ? lessons[topicIndex] : lessons[0];

  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState(false);

  const branchNumber = useMemo(() => {
    const branches = [
      "Core Concepts",
      "React.js",
      "Node.js & Express.js",
      "MongoDB",
      "DevOps & Deployment",
      "Advanced Topics",
      "Soft Skills & Workflows",
    ];

    return branches.indexOf(lesson.branch) + 1;
  }, [lesson.branch]);

  useEffect(() => {
    setSelectedAnswer("");
    setShowAnswer(false);
    setCompleted(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [topicId]);

  const checkAnswer = () => {
    if (selectedAnswer) {
      setShowAnswer(true);
    }
  };

  const goToTopic = (index) => {
    if (index < 0 || index >= lessons.length) return;

    const nextLesson = lessons[index];

    navigate(`/topic/${nextLesson.slug}`, {
      state: {
        topic: nextLesson.title,
        branch: nextLesson.branch,
        group: nextLesson.group,
      },
    });
  };

  const goBack = () => {
    navigate("/skill-tree");
  };

  // ====================================================
  // UI
  // ====================================================

  return (
    <main className="topic-learning-page">
      <div className="topic-learning-container">

        {/* TOP NAVIGATION */}

        <div className="topic-topbar">
          <button
            className="topic-back-button"
            onClick={goBack}
          >
            ← Back to Skill Tree
          </button>

          <div className="topic-breadcrumb">
            Training Ground / {lesson.branch} / {lesson.title}
          </div>
        </div>

        {/* HERO */}

        <section className="topic-hero">
          <div className="topic-hero-content">

            <div className="topic-eyebrow">
              <span className="topic-live-dot" />
              {`BRANCH ${String(branchNumber).padStart(2, "0")} · ${lesson.branch.toUpperCase()}`}
            </div>

            <h1>{lesson.title}</h1>

            <p>{lesson.subtitle}</p>

            <div className="topic-hero-tags">
              <span>🌱 Beginner Friendly</span>
              <span>🎯 Visual Learning</span>
              <span>⏱️ {lesson.duration}</span>
            </div>

            <div className="tl-lesson-meta">
              <span>{lesson.group}</span>
              <span>
                Topic {topicIndex + 1} / {lessons.length}
              </span>
            </div>

          </div>

          <div className="topic-hero-art">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />

            <div className="hero-browser">
              <div className="hero-browser-top">
                <span />
                <span />
                <span />
              </div>

              <div className="hero-browser-content">
                <div className="hero-browser-nav">
                  <b>7CodeArena</b>
                  <span>☰</span>
                </div>

                <div className="hero-browser-banner">
                  <div className="hero-banner-text">
                    <i />
                    <i />
                    <i />
                    <span>Learn & Build</span>
                  </div>

                  <div className="hero-banner-circle">
                    💻
                  </div>
                </div>

                <div className="hero-browser-cards">
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            </div>

            <div className="hero-floating-chip chip-html">
              LEARN
            </div>

            <div className="hero-floating-chip chip-css">
              PRACTICE
            </div>

            <div className="hero-floating-chip chip-js">
              BUILD
            </div>

            <div className="hero-sparkle sparkle-one">✦</div>
            <div className="hero-sparkle sparkle-two">✧</div>
          </div>
        </section>

        {/* SECTION 01 - INTRODUCTION */}

        <section className="topic-section">
          <div className="topic-section-heading">
            <div className="topic-section-number">01</div>

            <div>
              <span className="topic-section-label">
                INTRODUCTION
              </span>

              <h2>What is {lesson.title}?</h2>

              <p>
                Let's understand the concept from the beginning.
              </p>
            </div>
          </div>

          <div className="website-definition">
            <span className="definition-icon">💡</span>
            <p>{lesson.intro}</p>
          </div>

          <div className="website-explanation">
            <h3>Why do we need it?</h3>

            <p>{lesson.why}</p>

            <div className="real-example">
              <span>REAL-WORLD EXAMPLE</span>
              <p>{lesson.example}</p>
            </div>
          </div>
        </section>

        {/* SECTION 02 - VISUAL EXPLANATION */}

        <section className="topic-section">
          <div className="topic-section-heading">
            <div className="topic-section-number">02</div>

            <div>
              <span className="topic-section-label">
                VISUAL EXPLANATION
              </span>

              <h2>See How It Works</h2>

              <p>
                Follow the flow from one step to the next.
              </p>
            </div>
          </div>

          <div className="tl-diagram">
            {lesson.diagram.map((item, index) => (
              <div
                className="tl-diagram-item"
                key={`${item[1]}-${index}`}
              >
                <div className="tl-diagram-icon">
                  {item[0]}
                </div>

                <b>{item[1]}</b>

                {index < lesson.diagram.length - 1 && (
                  <span className="tl-diagram-arrow">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="tl-steps">
            {lesson.steps.map((step, index) => (
              <div className="tl-step" key={index}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03 - CODE */}

        <section className="topic-section">
          <div className="topic-section-heading">
            <div className="topic-section-number">03</div>

            <div>
              <span className="topic-section-label">
                PRACTICAL EXAMPLE
              </span>

              <h2>Let's See Some Code</h2>

              <p>
                Understand the example and its expected output.
              </p>
            </div>
          </div>

          <div className="tl-code-card">
            <div className="tl-code-heading">
              <span>● ● ●</span>
              <b>Example Code</b>
              <span>CODE</span>
            </div>

            <pre>
              <code>{lesson.code}</code>
            </pre>

            <div className="tl-output">
              <b>EXPECTED OUTPUT</b>
              <pre>{lesson.output}</pre>
            </div>
          </div>
        </section>

        {/* SECTION 04 - PRACTICE */}

        <section className="topic-section">
          <div className="topic-section-heading">
            <div className="topic-section-number">04</div>

            <div>
              <span className="topic-section-label">
                YOUR TURN
              </span>

              <h2>Practice Activity</h2>

              <p>Now try something yourself.</p>
            </div>
          </div>

          <div className="tl-task">
            <span>🧑‍💻 YOUR TASK</span>

            <h3>Complete this activity</h3>

            <p>{lesson.task}</p>
          </div>
        </section>

        {/* SECTION 05 - QUIZ */}

        <section className="topic-quiz-section">
          <div className="quiz-heading">
            <span>🧠 KNOWLEDGE CHECK</span>

            <h2>Test Your Understanding</h2>

            <p>Choose the correct answer.</p>
          </div>

          <div className="quiz-card">
            <div className="quiz-question-number">
              QUESTION 01 / 01
            </div>

            <h3>{lesson.quiz.question}</h3>

            <div className="quiz-options">
              {lesson.quiz.options.map((answer) => (
                <button
                  type="button"
                  key={answer}
                  className={`quiz-option ${
                    selectedAnswer === answer ? "selected" : ""
                  } ${
                    showAnswer &&
                    answer === lesson.quiz.answer
                      ? "correct"
                      : ""
                  } ${
                    showAnswer &&
                    selectedAnswer === answer &&
                    answer !== lesson.quiz.answer
                      ? "wrong"
                      : ""
                  }`}
                  onClick={() => {
                    setSelectedAnswer(answer);
                    setShowAnswer(false);
                  }}
                >
                  <span className="quiz-radio">
                    {selectedAnswer === answer ? "●" : ""}
                  </span>

                  {answer}

                  {showAnswer &&
                    answer === lesson.quiz.answer && (
                      <b>✓</b>
                    )}
                </button>
              ))}
            </div>

            {showAnswer && (
              <div
                className={`quiz-feedback ${
                  selectedAnswer === lesson.quiz.answer
                    ? "right"
                    : "try-again"
                }`}
              >
                {selectedAnswer === lesson.quiz.answer
                  ? "Correct! "
                  : "Not quite. "}
                {lesson.quiz.explanation}
              </div>
            )}

            <div className="quiz-actions">
              <button
                type="button"
                className="quiz-submit"
                disabled={!selectedAnswer}
                onClick={
                  showAnswer
                    ? () => {
                        setSelectedAnswer("");
                        setShowAnswer(false);
                      }
                    : checkAnswer
                }
              >
                {showAnswer ? "Try Again" : "Check Answer →"}
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 06 - COMPLETION */}

        <section className="topic-complete-section">
          <div className="complete-icon">
            {completed ? "🎉" : "🚀"}
          </div>

          <div>
            <span>YOUR LEARNING PROGRESS</span>

            <h2>
              {completed
                ? "Topic Completed!"
                : "Finished Learning?"}
            </h2>

            <p>
              {completed
                ? "Great work! You have completed this lesson."
                : "Complete the lesson and continue your learning journey."}
            </p>
          </div>

          <button
            type="button"
            className={completed ? "completed-button" : ""}
            onClick={() => setCompleted(true)}
          >
            {completed ? "✓ Completed" : "Mark as Completed"}
          </button>
        </section>

        {/* PREVIOUS / NEXT TOPIC */}

        <div className="tl-topic-navigation">
          <button
            type="button"
            disabled={topicIndex <= 0}
            onClick={() => goToTopic(topicIndex - 1)}
          >
            ← Previous Topic
          </button>

          <span>
            Topic {topicIndex + 1} of {lessons.length}
          </span>

          <button
            type="button"
            disabled={topicIndex >= lessons.length - 1}
            onClick={() => goToTopic(topicIndex + 1)}
          >
            Next Topic →
          </button>
        </div>

        {/* FOOTER */}

        <footer className="topic-footer">
          <span>7CodeArena · Training Ground</span>
          <span>Learn • Practice • Build</span>
        </footer>

      </div>
    </main>
  );
}
