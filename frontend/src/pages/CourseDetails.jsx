
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCourseById } from "../services/courseService";
import "./CourseDetails.css";

/* =========================================
   MERN STACK FLOW
========================================= */

const mernFlow = [
  {
    id: "react",
    name: "React",
    subtitle: "Frontend UI",
    color: "#8b5cf6",
    detail:
      "React is a JavaScript library used to build user interfaces. It helps developers create reusable components, manage data using state and build interactive websites.",
  },
  {
    id: "express",
    name: "Express",
    subtitle: "Backend Framework",
    color: "#64748b",
    detail:
      "Express.js is a backend framework for Node.js. It helps developers create APIs, manage routes and handle requests from the frontend.",
  },
  {
    id: "node",
    name: "Node.js",
    subtitle: "JavaScript Runtime",
    color: "#16a34a",
    detail:
      "Node.js allows JavaScript to run outside the browser. Developers use it to build servers, backend applications and APIs.",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    subtitle: "Database",
    color: "#059669",
    detail:
      "MongoDB is a NoSQL database that stores information in flexible document format. It is commonly used to store application users, products and other data.",
  },
];

/* =========================================
   DEFAULT MODULES
========================================= */

const defaultModules = [
  {
    title: "Introduction & Fundamentals",
    description: "Understand the basic concepts.",
    topics: [
      "Introduction",
      "Core Concepts",
      "Environment Setup",
    ],
  },
  {
    title: "Practical Development",
    description: "Learn by building small examples.",
    topics: [
      "Practical Examples",
      "Hands-on Practice",
      "Mini Project",
    ],
  },
  {
    title: "Real World Application",
    description: "Apply your knowledge in projects.",
    topics: [
      "Project Structure",
      "Integration",
      "Final Project",
    ],
  },
];

/* =========================================
   ALL SKILL LEARNING CONTENT
========================================= */

const skillContent = {
  "version-control": {
    title: "Git & GitHub",
    subtitle: "Version Control",
    description:
      "Learn how developers track code changes, manage repositories and collaborate with teams.",

    sections: [
      {
        title: "What is Version Control?",
        definition:
          "Version Control is a system that records changes made to files over time. It helps developers understand what changed, when it changed and who made the change.",
        example:
          "Imagine writing an assignment. You save different versions so you can return to an older version if your latest changes are incorrect.",
        steps: [
          "Create your project files.",
          "Make changes to the code.",
          "Save a version using a commit.",
          "Check previous versions whenever required.",
        ],
        takeaway:
          "Version Control protects your project history and makes teamwork easier.",
      },
      {
        title: "Git vs GitHub",
        definition:
          "Git is a version control tool installed on your computer. GitHub is an online platform where developers host Git repositories and collaborate.",
        example:
          "Git manages your code changes locally. GitHub lets your team access and review your project online.",
        steps: [
          "Install Git on your computer.",
          "Create or open a project.",
          "Use Git to track changes.",
          "Upload your commits to GitHub.",
        ],
        takeaway:
          "Git is the tool. GitHub is the online collaboration platform.",
      },
      {
        title: "Repository",
        definition:
          "A repository is a project folder managed by Git. It contains project files and their version history.",
        example:
          "Your 7CodeArena project can have a repository containing frontend, backend and documentation folders.",
        steps: [
          "Create a project folder.",
          "Open the terminal inside it.",
          "Run git init.",
          "Git starts tracking the project.",
        ],
        takeaway:
          "A repository stores your project and its history.",
        command: "git init",
      },
      {
        title: "Commit and Push",
        definition:
          "A commit saves a snapshot of staged changes. Push uploads local commits to a remote repository such as GitHub.",
        example:
          "After creating a login page, you can save the changes in a commit and upload them to GitHub.",
        steps: [
          "Check changes using git status.",
          "Select files using git add.",
          "Save changes using git commit.",
          "Upload commits using git push.",
        ],
        takeaway:
          "Commit saves changes locally. Push uploads them online.",
        command:
          'git add .\ngit commit -m "Added login page"\ngit push',
      },
      {
        title: "Branches",
        definition:
          "A branch is a separate development line. Developers use branches to work on new features without directly changing the main branch.",
        example:
          "One developer can work on the frontend branch while another works on the backend branch.",
        steps: [
          "Start from the main branch.",
          "Create a feature branch.",
          "Make changes in that branch.",
          "Review and merge completed changes.",
        ],
        takeaway:
          "Branches help developers work independently.",
        command: "git switch -c login-feature",
      },
      {
        title: "Pull Requests",
        definition:
          "A Pull Request is a request to review and merge code changes into another branch.",
        example:
          "After completing a login feature, you create a Pull Request so your teammate can review your code.",
        steps: [
          "Push your feature branch to GitHub.",
          "Open your GitHub repository.",
          "Create a Pull Request.",
          "Ask teammates to review the code.",
          "Merge after approval.",
        ],
        takeaway:
          "Pull Requests make code review and collaboration easier.",
      },
    ],

    commands: [
      ["git --version", "Check Git installation"],
      ["git status", "Check current file changes"],
      ["git add .", "Stage project changes"],
      ['git commit -m "message"', "Save a snapshot"],
      ["git push", "Upload commits to GitHub"],
      ["git pull", "Get and integrate remote changes"],
      ["git clone URL", "Copy a remote repository"],
      ["git branch", "List local branches"],
      ["git switch -c feature", "Create and switch to a branch"],
      ["git merge branch-name", "Merge another branch"],
    ],

    practical: [
      "Install Git on your computer.",
      "Configure your Git username and email.",
      "Create a new GitHub repository.",
      "Initialize Git in a sample project.",
      "Create your first commit.",
      "Create a feature branch.",
      "Push your project to GitHub.",
    ],

    quiz: [
      {
        q: "Git kya hai?",
        options: [
          "Database",
          "Version Control System",
          "Browser",
        ],
        answer: 1,
        explanation:
          "Git tracks changes in files and manages different versions of a project.",
      },
      {
        q: "GitHub kya hai?",
        options: [
          "Online code hosting platform",
          "Programming language",
          "Operating system",
        ],
        answer: 0,
        explanation:
          "GitHub hosts Git repositories online and supports collaboration.",
      },
      {
        q: "Changes ka snapshot save karne ke liye kya use hota hai?",
        options: ["git push", "git commit", "git clone"],
        answer: 1,
        explanation:
          "git commit saves staged changes in the project history.",
      },
      {
        q: "New branch banane ke liye kaunsi command hai?",
        options: [
          "git status",
          "git switch -c feature",
          "git push",
        ],
        answer: 1,
        explanation:
          "git switch -c creates a new branch and switches to it.",
      },
      {
        q: "Pull Request ka purpose kya hai?",
        options: [
          "Delete files",
          "Review and merge code changes",
          "Install Git",
        ],
        answer: 1,
        explanation:
          "A Pull Request lets team members review changes before merging.",
      },
    ],
  },

  "agile-scrum": {
    title: "Agile & Scrum",
    subtitle: "Team Workflow",
    description:
      "Understand how software development teams plan, organize and deliver work.",

    sections: [
      {
        title: "What is Agile?",
        definition:
          "Agile is a software development approach where teams build products in small steps, collect feedback and improve continuously.",
        example:
          "Instead of building an entire shopping website at once, a team first develops login, then products, then cart and payment.",
        steps: [
          "Understand customer requirements.",
          "Divide work into smaller tasks.",
          "Build a small working feature.",
          "Collect feedback.",
          "Improve the product.",
        ],
        takeaway:
          "Agile focuses on teamwork, feedback and continuous improvement.",
      },
      {
        title: "What is Scrum?",
        definition:
          "Scrum is an Agile framework that organizes work into short periods called Sprints.",
        example:
          "A development team plans login and registration features for a two-week Sprint.",
        steps: [
          "Select tasks from the product backlog.",
          "Plan work for the Sprint.",
          "Develop the selected features.",
          "Review completed work.",
          "Discuss improvements.",
        ],
        takeaway:
          "Scrum gives teams a structured way to follow Agile principles.",
      },
      {
        title: "Scrum Roles",
        definition:
          "Scrum defines three main accountabilities: Product Owner, Scrum Master and Developers.",
        example:
          "The Product Owner decides priorities, the Scrum Master helps the process run smoothly and Developers build the product.",
        steps: [
          "Product Owner manages product priorities.",
          "Scrum Master supports the Scrum process.",
          "Developers create and test the product.",
        ],
        takeaway:
          "Each role contributes to successful product delivery.",
      },
      {
        title: "Sprint Planning",
        definition:
          "Sprint Planning is a meeting where the team decides what work can be completed during the next Sprint.",
        example:
          "The team selects login, profile page and password reset tasks for the next two weeks.",
        steps: [
          "Review the product backlog.",
          "Discuss task requirements.",
          "Estimate the work.",
          "Select Sprint goals.",
        ],
        takeaway:
          "Sprint Planning helps the team start with a clear goal.",
      },
      {
        title: "Daily Standup",
        definition:
          "A Daily Standup is a short team meeting to share progress and identify blockers.",
        example:
          "A developer says: Yesterday I completed login API. Today I will connect it to React. I need help with authentication errors.",
        steps: [
          "What did I complete yesterday?",
          "What will I work on today?",
          "What is blocking my progress?",
        ],
        takeaway:
          "Daily Standups keep everyone informed.",
      },
      {
        title: "Sprint Review and Retrospective",
        definition:
          "A Sprint Review demonstrates completed work. A Retrospective discusses how the team can improve its process.",
        example:
          "The team demonstrates a completed dashboard and later discusses how to improve communication.",
        steps: [
          "Show completed features.",
          "Collect stakeholder feedback.",
          "Discuss what worked well.",
          "Identify improvement areas.",
          "Plan better ways of working.",
        ],
        takeaway:
          "Review checks the product. Retrospective improves the team process.",
      },
    ],

    practical: [
      "Create a sample project backlog.",
      "Divide a project into small tasks.",
      "Plan a one-week Sprint.",
      "Write three Daily Standup updates.",
      "Conduct a sample Sprint Review.",
      "Write a Sprint Retrospective.",
    ],

    quiz: [
      {
        q: "Agile ka main focus kya hai?",
        options: [
          "Continuous improvement",
          "Avoiding teamwork",
          "Writing documentation only",
        ],
        answer: 0,
        explanation:
          "Agile focuses on delivering value through teamwork, feedback and continuous improvement.",
      },
      {
        q: "Scrum mein work periods ko kya kehte hain?",
        options: ["Branches", "Sprints", "Databases"],
        answer: 1,
        explanation:
          "A Sprint is a fixed-length period in which a team works toward a goal.",
      },
      {
        q: "Product Owner ka main responsibility kya hai?",
        options: [
          "Manage product priorities",
          "Install software",
          "Write all code",
        ],
        answer: 0,
        explanation:
          "The Product Owner is responsible for maximizing product value and managing backlog priorities.",
      },
      {
        q: "Daily Standup ka purpose kya hai?",
        options: [
          "Annual performance review",
          "Share progress and blockers",
          "Deploy application",
        ],
        answer: 1,
        explanation:
          "Daily Standups help the team coordinate its work.",
      },
      {
        q: "Retrospective mein kya discuss hota hai?",
        options: [
          "Team improvement",
          "Only salaries",
          "Database installation",
        ],
        answer: 0,
        explanation:
          "A Retrospective helps the team identify improvements for future Sprints.",
      },
    ],
  },

  "project-management": {
    title: "Project Management",
    subtitle: "Planning & Execution",
    description:
      "Learn how to plan tasks, manage deadlines, organize teams and deliver projects.",

    sections: [
      {
        title: "What is Project Management?",
        definition:
          "Project Management is the process of planning, organizing and controlling work to achieve a specific goal within agreed time and resources.",
        example:
          "Building an online shopping website requires planning design, development, testing and deployment.",
        steps: [
          "Understand the project goal.",
          "Identify required tasks.",
          "Assign responsibilities.",
          "Track progress.",
          "Deliver the final project.",
        ],
        takeaway:
          "Project Management helps teams complete work in an organized way.",
      },
      {
        title: "Project Planning",
        definition:
          "Project Planning defines what needs to be done, who will do it, when it should be completed and what resources are needed.",
        example:
          "For a student management system, plan login, student records, attendance and reports.",
        steps: [
          "Define the project objective.",
          "List the required features.",
          "Divide features into tasks.",
          "Assign task owners.",
          "Set deadlines.",
        ],
        takeaway:
          "Good planning reduces confusion and delays.",
      },
      {
        title: "Task Management",
        definition:
          "Task Management means creating, assigning, prioritizing and tracking individual pieces of work.",
        example:
          "A task board may show Login API as To Do, In Progress or Completed.",
        steps: [
          "Create a task.",
          "Describe the expected result.",
          "Assign an owner.",
          "Set priority and deadline.",
          "Update its status.",
        ],
        takeaway:
          "Every task should have a clear owner and expected result.",
      },
      {
        title: "Time and Deadline Management",
        definition:
          "Time Management helps teams estimate how long tasks will take and complete work within deadlines.",
        example:
          "A developer estimates two days for a login page and one day for testing.",
        steps: [
          "Estimate task duration.",
          "Identify dependencies.",
          "Set realistic deadlines.",
          "Track progress regularly.",
          "Report delays early.",
        ],
        takeaway:
          "Realistic deadlines and regular updates improve delivery.",
      },
      {
        title: "Risk Management",
        definition:
          "Risk Management identifies possible problems before they affect the project.",
        example:
          "If a developer may be unavailable, the team can document the work and arrange backup support.",
        steps: [
          "Identify possible risks.",
          "Estimate their impact.",
          "Decide preventive actions.",
          "Monitor risks.",
          "Prepare a backup plan.",
        ],
        takeaway:
          "Finding risks early helps prevent bigger problems.",
      },
      {
        title: "Project Delivery",
        definition:
          "Project Delivery is the process of completing, reviewing and handing over the final product.",
        example:
          "After testing a website, the team deploys it and shares the documentation with the client.",
        steps: [
          "Complete all required features.",
          "Test the application.",
          "Fix important issues.",
          "Deploy the product.",
          "Share documentation and handover details.",
        ],
        takeaway:
          "A project is not finished until it is tested and properly delivered.",
      },
    ],

    practical: [
      "Choose a sample project idea.",
      "Write the main project objective.",
      "Create a list of 10 tasks.",
      "Assign an owner to every task.",
      "Create a project timeline.",
      "Track tasks using a Kanban board.",
    ],

    quiz: [
      {
        q: "Project Management ka purpose kya hai?",
        options: [
          "Organize and deliver project work",
          "Only write code",
          "Delete project files",
        ],
        answer: 0,
        explanation:
          "Project Management organizes people, tasks, time and resources to achieve project goals.",
      },
      {
        q: "Task assignment mein kya important hai?",
        options: [
          "Clear task owner",
          "No deadline",
          "No task description",
        ],
        answer: 0,
        explanation:
          "Every task should have a clear owner and expected outcome.",
      },
      {
        q: "Risk Management kab karna chahiye?",
        options: [
          "Only after project failure",
          "Before and during project execution",
          "Never",
        ],
        answer: 1,
        explanation:
          "Risks should be identified and monitored throughout the project.",
      },
      {
        q: "Kanban board ka use kya hai?",
        options: [
          "Track task progress",
          "Store passwords",
          "Write programming languages",
        ],
        answer: 0,
        explanation:
          "Kanban boards visually show tasks and their current status.",
      },
      {
        q: "Project delivery mein kya include hota hai?",
        options: [
          "Testing and handover",
          "Only planning",
          "Ignoring bugs",
        ],
        answer: 0,
        explanation:
          "Delivery includes final checks, deployment and handover.",
      },
    ],
  },

  communication: {
    title: "Communication Skills",
    subtitle: "Professional Skills",
    description:
      "Develop professional communication skills for working with teammates, managers and clients.",

    sections: [
      {
        title: "What is Professional Communication?",
        definition:
          "Professional Communication means sharing information clearly, respectfully and appropriately in a workplace.",
        example:
          "Instead of saying 'It is not working', explain which feature is failing and what error you are seeing.",
        steps: [
          "Understand the topic.",
          "Organize your thoughts.",
          "Use clear language.",
          "Share relevant details.",
          "Confirm understanding.",
        ],
        takeaway:
          "Good communication reduces confusion and improves teamwork.",
      },
      {
        title: "Active Listening",
        definition:
          "Active Listening means carefully understanding what another person is saying before responding.",
        example:
          "During a meeting, listen to your manager's requirements and repeat the important points to confirm understanding.",
        steps: [
          "Pay attention to the speaker.",
          "Avoid interrupting.",
          "Ask relevant questions.",
          "Summarize important information.",
          "Respond thoughtfully.",
        ],
        takeaway:
          "Listening is as important as speaking.",
      },
      {
        title: "Professional Email Writing",
        definition:
          "Professional email writing means sending clear, polite and structured messages for workplace communication.",
        example:
          "When reporting a completed task, mention the task name, completed work and any pending issue.",
        steps: [
          "Write a meaningful subject.",
          "Start with a polite greeting.",
          "Explain the purpose.",
          "Include necessary details.",
          "End with a professional closing.",
        ],
        takeaway:
          "A good email should be clear, short and professional.",
      },
      {
        title: "Team Communication",
        definition:
          "Team Communication means exchanging updates, ideas, feedback and information with colleagues.",
        example:
          "Tell your teammate when an API is ready so they can connect it with the frontend.",
        steps: [
          "Share regular progress updates.",
          "Ask for help when blocked.",
          "Respect other opinions.",
          "Give constructive feedback.",
          "Document important decisions.",
        ],
        takeaway:
          "Transparent communication helps teams work together.",
      },
      {
        title: "Meeting and Presentation Skills",
        definition:
          "Presentation Skills help you explain your work and ideas to other people in a structured way.",
        example:
          "During a project demo, explain the problem, your solution and the features you developed.",
        steps: [
          "Understand your audience.",
          "Prepare key points.",
          "Use simple language.",
          "Show relevant examples.",
          "Answer questions confidently.",
        ],
        takeaway:
          "Preparation makes presentations more effective.",
      },
      {
        title: "Giving and Receiving Feedback",
        definition:
          "Feedback is information shared to help someone understand what is working well and what can improve.",
        example:
          "Instead of saying 'Your code is bad', explain that a function can be divided into smaller reusable functions.",
        steps: [
          "Be respectful.",
          "Focus on the work, not the person.",
          "Give specific suggestions.",
          "Listen without becoming defensive.",
          "Apply useful feedback.",
        ],
        takeaway:
          "Constructive feedback helps everyone improve.",
      },
    ],

    practical: [
      "Introduce yourself in one minute.",
      "Write a professional task update.",
      "Prepare a sample work email.",
      "Explain a technical concept in simple English.",
      "Practise giving constructive feedback.",
      "Present a small project demo.",
    ],

    quiz: [
      {
        q: "Professional communication should be?",
        options: [
          "Clear and respectful",
          "Confusing",
          "Rude",
        ],
        answer: 0,
        explanation:
          "Professional communication should be clear, respectful and appropriate.",
      },
      {
        q: "Active Listening ka meaning kya hai?",
        options: [
          "Interrupting others",
          "Carefully understanding the speaker",
          "Ignoring questions",
        ],
        answer: 1,
        explanation:
          "Active Listening requires attention and thoughtful responses.",
      },
      {
        q: "A professional email should have?",
        options: [
          "Meaningful subject",
          "No context",
          "Unclear message",
        ],
        answer: 0,
        explanation:
          "A meaningful subject helps the receiver understand the purpose.",
      },
      {
        q: "Constructive feedback should focus on?",
        options: [
          "Personal attacks",
          "Improving the work",
          "Blaming people",
        ],
        answer: 1,
        explanation:
          "Constructive feedback gives useful suggestions for improvement.",
      },
      {
        q: "When should you ask for help?",
        options: [
          "When blocked or confused",
          "Never",
          "Only after missing a deadline",
        ],
        answer: 0,
        explanation:
          "Asking for help early prevents unnecessary delays.",
      },
    ],
  },

  "technical-documentation": {
    title: "Technical Documentation",
    subtitle: "Documentation",
    description:
      "Learn how to write project instructions, README files, API documentation and technical reports.",

    sections: [
      {
        title: "What is Technical Documentation?",
        definition:
          "Technical Documentation explains how a software system works, how to use it and how to maintain it.",
        example:
          "A new developer joins your project. Documentation helps them understand the setup process without asking every question.",
        steps: [
          "Understand the software.",
          "Identify the reader.",
          "Organize the information.",
          "Write clear instructions.",
          "Update documentation when the software changes.",
        ],
        takeaway:
          "Documentation makes technical knowledge easier to share.",
      },
      {
        title: "README File",
        definition:
          "A README file introduces a project and explains its purpose, installation, configuration and usage.",
        example:
          "A 7CodeArena README can explain the project, technologies, frontend setup and backend setup.",
        steps: [
          "Write the project name.",
          "Explain the project purpose.",
          "List technologies used.",
          "Add installation instructions.",
          "Explain how to run the project.",
          "Add screenshots when useful.",
        ],
        takeaway:
          "README is usually the first document a developer reads.",
        command: "README.md",
      },
      {
        title: "API Documentation",
        definition:
          "API Documentation explains how an application programming interface can be used by another application or developer.",
        example:
          "A login API document explains its endpoint, request body, successful response and possible errors.",
        steps: [
          "Write the API endpoint.",
          "Mention the HTTP method.",
          "Explain required parameters.",
          "Show a sample request.",
          "Show successful and error responses.",
        ],
        takeaway:
          "Good API documentation helps frontend and backend developers integrate easily.",
      },
      {
        title: "Code Comments",
        definition:
          "Code Comments are notes inside source code that explain important logic or decisions.",
        example:
          "A comment can explain why a complex calculation is required.",
        steps: [
          "Write comments for complex logic.",
          "Explain why something is done.",
          "Avoid unnecessary comments.",
          "Update comments when code changes.",
        ],
        takeaway:
          "Comments should improve understanding, not repeat obvious code.",
      },
      {
        title: "Project Reports",
        definition:
          "A Project Report describes project objectives, technologies, activities, results and challenges.",
        example:
          "An internship report may include the work completed during training and the skills developed.",
        steps: [
          "Introduce the project.",
          "Describe the problem.",
          "Explain the proposed solution.",
          "Mention technologies used.",
          "Describe implementation and results.",
          "Add conclusions and future improvements.",
        ],
        takeaway:
          "Reports provide a structured record of project work.",
      },
      {
        title: "Keeping Documentation Updated",
        definition:
          "Documentation Maintenance means updating instructions whenever project functionality or configuration changes.",
        example:
          "If the backend port changes from 5000 to 6000, update the setup guide.",
        steps: [
          "Review documentation during changes.",
          "Remove outdated instructions.",
          "Verify commands and examples.",
          "Ask teammates to review.",
          "Publish the updated document.",
        ],
        takeaway:
          "Outdated documentation can be more confusing than no documentation.",
      },
    ],

    practical: [
      "Create a README for a sample project.",
      "Write frontend setup instructions.",
      "Write backend setup instructions.",
      "Document a sample login API.",
      "Add meaningful comments to complex code.",
      "Prepare a project summary report.",
    ],

    quiz: [
      {
        q: "Technical Documentation ka purpose kya hai?",
        options: [
          "Explain software and its usage",
          "Hide project information",
          "Delete source code",
        ],
        answer: 0,
        explanation:
          "Documentation helps people understand, use and maintain software.",
      },
      {
        q: "README file ka common format kya hai?",
        options: [".exe", ".md", ".mp3"],
        answer: 1,
        explanation:
          "README.md is a Markdown file commonly used to introduce projects.",
      },
      {
        q: "API documentation mein kya hona chahiye?",
        options: [
          "Endpoint and request details",
          "Only company logo",
          "Only developer names",
        ],
        answer: 0,
        explanation:
          "API documentation should describe endpoints, methods, parameters and responses.",
      },
      {
        q: "Code comments ka use kab karna chahiye?",
        options: [
          "To explain complex logic",
          "On every single line",
          "To replace all code",
        ],
        answer: 0,
        explanation:
          "Comments are useful when they clarify important or complex decisions.",
      },
      {
        q: "Documentation kab update karni chahiye?",
        options: [
          "When project instructions change",
          "Never",
          "Only after five years",
        ],
        answer: 0,
        explanation:
          "Documentation should reflect the current state of the software.",
      },
    ],
  },

  "testing-code-review": {
    title: "Testing & Code Review",
    subtitle: "Code Quality",
    description:
      "Understand how developers find bugs, test software and improve code quality.",

    sections: [
      {
        title: "What is Software Testing?",
        definition:
          "Software Testing checks whether an application works as expected and helps identify defects before release.",
        example:
          "If a user clicks the Login button, testing checks whether valid credentials allow login and invalid credentials show an error.",
        steps: [
          "Understand the expected behavior.",
          "Prepare test scenarios.",
          "Execute the application.",
          "Compare actual and expected results.",
          "Report defects.",
        ],
        takeaway:
          "Testing helps improve software reliability and quality.",
      },
      {
        title: "Manual Testing",
        definition:
          "Manual Testing means a person checks application features without using automated test scripts.",
        example:
          "A tester manually opens a registration page and checks whether all form fields work.",
        steps: [
          "Open the application.",
          "Follow a test scenario.",
          "Enter test data.",
          "Check the result.",
          "Record pass or fail.",
        ],
        takeaway:
          "Manual testing is useful for checking user flows and visual behavior.",
      },
      {
        title: "Automated Testing",
        definition:
          "Automated Testing uses scripts and testing tools to execute checks automatically.",
        example:
          "A test script automatically checks whether a login API returns the correct response.",
        steps: [
          "Identify repetitive tests.",
          "Write test scripts.",
          "Run the scripts.",
          "Review the results.",
          "Fix failing tests.",
        ],
        takeaway:
          "Automation saves time when tests need to be repeated frequently.",
      },
      {
        title: "Debugging",
        definition:
          "Debugging is the process of finding, understanding and fixing errors in software.",
        example:
          "If a React page shows a blank screen, inspect browser console errors and the component code.",
        steps: [
          "Reproduce the problem.",
          "Read the error message.",
          "Identify the likely cause.",
          "Fix the issue.",
          "Test the solution again.",
        ],
        takeaway:
          "Good debugging starts by understanding the problem before changing code.",
      },
      {
        title: "Code Review",
        definition:
          "Code Review is the process of examining another developer's code to identify mistakes and suggest improvements.",
        example:
          "A teammate reviews your React component and suggests using a reusable function instead of repeating logic.",
        steps: [
          "Read the changed code.",
          "Check functionality.",
          "Look for security problems.",
          "Check readability.",
          "Share constructive suggestions.",
        ],
        takeaway:
          "Code Review improves quality and encourages knowledge sharing.",
      },
      {
        title: "Bug Reporting",
        definition:
          "A Bug Report describes an issue so developers can reproduce and fix it.",
        example:
          "A report explains that clicking Submit with a valid email does not create an account.",
        steps: [
          "Write a clear bug title.",
          "Describe the environment.",
          "List steps to reproduce.",
          "Mention expected behavior.",
          "Mention actual behavior.",
          "Attach screenshots when useful.",
        ],
        takeaway:
          "A good bug report helps developers find the problem faster.",
      },
    ],

    practical: [
      "Write five test cases for a login page.",
      "Test valid and invalid form inputs.",
      "Find and fix a simple JavaScript error.",
      "Review a teammate's code.",
      "Write a sample bug report.",
      "Run a test after fixing a bug.",
    ],

    quiz: [
      {
        q: "Software Testing ka purpose kya hai?",
        options: [
          "Find defects and verify behavior",
          "Only design logos",
          "Delete application data",
        ],
        answer: 0,
        explanation:
          "Testing checks whether the application behaves as expected.",
      },
      {
        q: "Manual Testing kaun karta hai?",
        options: [
          "Only a computer script",
          "A person executing test steps",
          "A database",
        ],
        answer: 1,
        explanation:
          "Manual testing is performed by a person without automated test scripts.",
      },
      {
        q: "Debugging ka meaning kya hai?",
        options: [
          "Finding and fixing errors",
          "Creating a database",
          "Changing a website color",
        ],
        answer: 0,
        explanation:
          "Debugging identifies the cause of errors and fixes them.",
      },
      {
        q: "Code Review kyun kiya jata hai?",
        options: [
          "Improve code quality",
          "Increase file size",
          "Remove all comments",
        ],
        answer: 0,
        explanation:
          "Code Review identifies issues and improves readability and maintainability.",
      },
      {
        q: "Bug Report mein kya hona chahiye?",
        options: [
          "Steps to reproduce",
          "Only developer photo",
          "Unrelated information",
        ],
        answer: 0,
        explanation:
          "Steps to reproduce help developers understand and investigate a defect.",
      },
    ],
  },

  "security-awareness": {
    title: "Security Awareness",
    subtitle: "Application Security",
    description:
      "Learn essential security practices to protect applications, user information and credentials.",

    sections: [
      {
        title: "What is Application Security?",
        definition:
          "Application Security means protecting software and its data against unauthorized access, misuse and attacks.",
        example:
          "An online shopping application must protect customer passwords, addresses and payment-related information.",
        steps: [
          "Identify sensitive information.",
          "Control who can access it.",
          "Validate user input.",
          "Protect credentials.",
          "Monitor suspicious activity.",
        ],
        takeaway:
          "Security should be considered throughout development.",
      },
      {
        title: "Authentication",
        definition:
          "Authentication verifies the identity of a user.",
        example:
          "When a user enters an email and password, the application checks whether the credentials are valid.",
        steps: [
          "User enters credentials.",
          "Application validates the credentials.",
          "Identity is verified.",
          "Application creates a secure session or token.",
        ],
        takeaway:
          "Authentication answers: Who are you?",
      },
      {
        title: "Authorization",
        definition:
          "Authorization decides what an authenticated user is allowed to access.",
        example:
          "A student can view learning content, but only an authorized administrator can manage all users.",
        steps: [
          "Verify the user identity.",
          "Check the user's role.",
          "Check required permissions.",
          "Allow or deny the action.",
        ],
        takeaway:
          "Authorization answers: What are you allowed to do?",
      },
      {
        title: "Password Security",
        definition:
          "Password Security protects account credentials from unauthorized access.",
        example:
          "A website should store password hashes instead of storing users' plain text passwords.",
        steps: [
          "Use strong passwords.",
          "Never share passwords.",
          "Hash passwords using a suitable password-hashing algorithm.",
          "Use secure password reset processes.",
          "Enable additional authentication where possible.",
        ],
        takeaway:
          "Never store passwords in plain text.",
      },
      {
        title: "Input Validation",
        definition:
          "Input Validation checks whether data received from users follows expected rules.",
        example:
          "A registration form should validate email format and reject invalid input.",
        steps: [
          "Identify expected input types.",
          "Check required fields.",
          "Validate length and format.",
          "Reject invalid data.",
          "Validate again on the server.",
        ],
        takeaway:
          "Never trust user input automatically.",
      },
      {
        title: "Environment Variables and Secrets",
        definition:
          "Environment Variables store configuration values outside source code. Secrets include passwords, API keys and database credentials.",
        example:
          "A MongoDB connection string should be stored in a protected environment variable instead of being written directly in public code.",
        steps: [
          "Store secrets outside source code.",
          "Use protected environment variables.",
          "Add local .env files to .gitignore.",
          "Share only safe example configuration.",
          "Rotate credentials if exposed.",
        ],
        takeaway:
          "Never publish private credentials in a public repository.",
      },
    ],

    practical: [
      "Identify sensitive data in a sample application.",
      "Explain Authentication and Authorization.",
      "Validate a registration form.",
      "Create a safe .gitignore file.",
      "Identify insecure password storage.",
      "Review an API for missing permission checks.",
    ],

    quiz: [
      {
        q: "Application Security ka purpose kya hai?",
        options: [
          "Protect application and data",
          "Increase website animations",
          "Change database colors",
        ],
        answer: 0,
        explanation:
          "Application Security protects software and information from unauthorized access and attacks.",
      },
      {
        q: "Authentication kya verify karta hai?",
        options: [
          "User identity",
          "Website color",
          "File size",
        ],
        answer: 0,
        explanation:
          "Authentication verifies who the user is.",
      },
      {
        q: "Authorization kya decide karta hai?",
        options: [
          "User permissions",
          "Internet speed",
          "Screen size",
        ],
        answer: 0,
        explanation:
          "Authorization determines what an authenticated user can access.",
      },
      {
        q: "Passwords ko kaise store karna chahiye?",
        options: [
          "Plain text",
          "Secure password hashes",
          "Public GitHub file",
        ],
        answer: 1,
        explanation:
          "Passwords should be stored using suitable password-hashing algorithms.",
      },
      {
        q: "MongoDB credentials kahan store karne chahiye?",
        options: [
          "Public source code",
          "Protected environment variables",
          "Public README",
        ],
        answer: 1,
        explanation:
          "Sensitive credentials should be kept outside public source code.",
      },
    ],
  },

  "devops-delivery": {
    title: "DevOps & Delivery",
    subtitle: "Deployment",
    description:
      "Understand how development teams build, test, deploy and maintain software applications.",

    sections: [
      {
        title: "What is DevOps?",
        definition:
          "DevOps is a set of practices that improves collaboration between development and operations teams and supports faster, reliable software delivery.",
        example:
          "Developers write code while deployment teams help run the application. DevOps practices bring these activities closer together.",
        steps: [
          "Plan the work.",
          "Write and manage code.",
          "Build the application.",
          "Test the changes.",
          "Deploy the application.",
          "Monitor its performance.",
        ],
        takeaway:
          "DevOps connects development, delivery and operations.",
      },
      {
        title: "Development vs Production",
        definition:
          "Development is the environment where developers build and test software. Production is the live environment used by real users.",
        example:
          "You test a new feature on localhost before releasing it to the live website.",
        steps: [
          "Develop locally.",
          "Test the feature.",
          "Review changes.",
          "Prepare production configuration.",
          "Release to real users.",
        ],
        takeaway:
          "Test changes before making them available to real users.",
      },
      {
        title: "Deployment",
        definition:
          "Deployment is the process of making an application available in an environment where users can access it.",
        example:
          "After completing your MERN application, you deploy the frontend and backend to hosting platforms.",
        steps: [
          "Prepare application code.",
          "Configure environment variables.",
          "Build the frontend if required.",
          "Deploy frontend and backend.",
          "Check the live application.",
        ],
        takeaway:
          "Deployment makes your application accessible to users.",
      },
      {
        title: "CI/CD",
        definition:
          "Continuous Integration frequently integrates code changes and runs automated checks. Continuous Delivery or Deployment helps prepare or release tested changes.",
        example:
          "When a developer pushes code to GitHub, an automated workflow can run tests and build the application.",
        steps: [
          "Developer pushes code.",
          "Automation starts.",
          "Build process runs.",
          "Automated tests execute.",
          "Changes become ready for delivery or deployment.",
        ],
        takeaway:
          "CI/CD automates repetitive software delivery tasks.",
      },
      {
        title: "Environment Variables",
        definition:
          "Environment Variables provide configuration values separately for different environments.",
        example:
          "Your local backend may use one database URL while production uses another.",
        steps: [
          "Identify configuration values.",
          "Create environment-specific settings.",
          "Keep secrets protected.",
          "Configure variables on the hosting platform.",
          "Verify the application.",
        ],
        takeaway:
          "Do not hardcode passwords or production credentials in source code.",
      },
      {
        title: "Monitoring and Maintenance",
        definition:
          "Monitoring checks application health and performance. Maintenance includes fixing problems and keeping the application updated.",
        example:
          "If a deployed API stops responding, logs and monitoring tools help developers investigate the issue.",
        steps: [
          "Check application health.",
          "Review logs and errors.",
          "Monitor performance.",
          "Fix problems.",
          "Update dependencies and configuration.",
        ],
        takeaway:
          "Software needs attention even after deployment.",
      },
    ],

    practical: [
      "Run a MERN application locally.",
      "Understand development and production environments.",
      "Prepare environment variables.",
      "Create a basic deployment checklist.",
      "Understand a sample GitHub Actions workflow.",
      "Check application logs after deployment.",
    ],

    quiz: [
      {
        q: "DevOps ka main goal kya hai?",
        options: [
          "Improve development and operations collaboration",
          "Stop testing",
          "Remove developers",
        ],
        answer: 0,
        explanation:
          "DevOps improves collaboration and software delivery.",
      },
      {
        q: "Production environment kya hota hai?",
        options: [
          "Live environment for users",
          "Only a notebook",
          "A programming language",
        ],
        answer: 0,
        explanation:
          "Production is where the application runs for real users.",
      },
      {
        q: "Deployment ka meaning kya hai?",
        options: [
          "Make an application available",
          "Delete application",
          "Rename a variable",
        ],
        answer: 0,
        explanation:
          "Deployment makes software available in a target environment.",
      },
      {
        q: "CI/CD mein automation ka use kyun hota hai?",
        options: [
          "Automate build and delivery checks",
          "Delete all tests",
          "Avoid version control",
        ],
        answer: 0,
        explanation:
          "CI/CD automates build, test and delivery activities.",
      },
      {
        q: "Application Monitoring ka purpose kya hai?",
        options: [
          "Observe health and performance",
          "Change font size",
          "Write project reports",
        ],
        answer: 0,
        explanation:
          "Monitoring helps teams identify errors and performance problems.",
      },
    ],
  },
};

/* =========================================
   MERN STACK CONTENT
========================================= */

const mernContent = {
  title: "MERN Stack Developer",
  subtitle: "Full Stack Development",
  description:
    "Learn how frontend, backend and database technologies work together to build full-stack web applications.",

  sections: [
    {
      title: "What is Full Stack Development?",
      definition:
        "Full Stack Development means building both the frontend and backend of an application and connecting them with a database.",
      example:
        "In an online shopping website, users see products on the frontend, the backend processes orders and the database stores product information.",
      steps: [
        "Frontend displays the application.",
        "Backend handles business logic.",
        "Database stores application information.",
        "APIs connect the frontend and backend.",
      ],
      takeaway:
        "A Full Stack Developer understands the complete application flow.",
    },
    {
      title: "HTML, CSS and JavaScript",
      definition:
        "HTML creates the structure of a webpage, CSS controls its appearance and JavaScript adds interactive behavior.",
      example:
        "For a login form, HTML creates the fields, CSS styles them and JavaScript handles user interactions.",
      steps: [
        "HTML creates page elements.",
        "CSS controls layout and design.",
        "JavaScript handles actions.",
        "The browser displays the result.",
      ],
      takeaway:
        "HTML builds structure, CSS adds style and JavaScript adds behavior.",
    },
    {
      title: "React.js",
      definition:
        "React is a JavaScript library for building user interfaces using reusable components.",
      example:
        "A dashboard can have reusable Header, Sidebar, StatisticsCard and Footer components.",
      steps: [
        "Create React components.",
        "Pass data using props.",
        "Manage changing data using state.",
        "Handle user events.",
        "Display updated UI.",
      ],
      takeaway:
        "React helps build reusable and interactive user interfaces.",
      command: "npm create vite@latest my-app -- --template react",
    },
    {
      title: "Node.js",
      definition:
        "Node.js is a JavaScript runtime that allows JavaScript to run outside the browser.",
      example:
        "A Node.js application can create a server that receives requests from a React frontend.",
      steps: [
        "Install Node.js.",
        "Create a JavaScript file.",
        "Write server-side code.",
        "Run it using Node.",
      ],
      takeaway:
        "Node.js allows JavaScript to be used for backend development.",
      command: "node app.js",
    },
    {
      title: "Express.js",
      definition:
        "Express.js is a web framework built on Node.js that makes it easier to create servers and APIs.",
      example:
        "A React application sends a request to an Express API to retrieve a list of courses.",
      steps: [
        "Create a Node.js project.",
        "Install Express.",
        "Create API routes.",
        "Handle incoming requests.",
        "Send responses.",
      ],
      takeaway:
        "Express helps organize backend routes and API logic.",
      command: "npm install express",
    },
    {
      title: "MongoDB",
      definition:
        "MongoDB is a NoSQL database that stores information as documents in collections.",
      example:
        "A course application can store each course as a document containing its title, description and topics.",
      steps: [
        "Create a database.",
        "Create a collection.",
        "Store documents.",
        "Read and update records.",
        "Delete records when required.",
      ],
      takeaway:
        "MongoDB stores application data in flexible document format.",
    },
    {
      title: "REST APIs",
      definition:
        "A REST API allows different parts of an application to communicate using HTTP requests.",
      example:
        "React sends GET /api/courses to retrieve course information from the backend.",
      steps: [
        "Frontend sends an HTTP request.",
        "Backend receives the request.",
        "Backend processes the request.",
        "Database provides or stores data.",
        "Backend sends a response.",
      ],
      takeaway:
        "APIs connect frontend and backend applications.",
    },
    {
      title: "Authentication",
      definition:
        "Authentication verifies the identity of a user before providing access to protected features.",
      example:
        "A user enters their email and password to log into a learning platform.",
      steps: [
        "User submits credentials.",
        "Backend verifies the credentials.",
        "Backend creates a session or token.",
        "Protected routes verify the user's identity.",
      ],
      takeaway:
        "Authentication verifies who the user is.",
    },
    {
      title: "Deployment",
      definition:
        "Deployment makes your full-stack application available to users over the internet.",
      example:
        "A MERN project can have a hosted React frontend, an Express backend and a cloud-hosted MongoDB database.",
      steps: [
        "Complete development.",
        "Test frontend and backend.",
        "Configure production environment variables.",
        "Deploy the frontend and backend.",
        "Verify the live application.",
      ],
      takeaway:
        "A project becomes useful to real users after successful deployment.",
    },
  ],

  practical: [
    "Create a basic HTML page.",
    "Style the page using CSS.",
    "Add interactions using JavaScript.",
    "Create a React application.",
    "Build an Express API.",
    "Connect MongoDB with the backend.",
    "Connect React with backend APIs.",
    "Build a small full-stack application.",
  ],

  quiz: [
    {
      q: "MERN ka full form kya hai?",
      options: [
        "MongoDB, Express, React, Node",
        "MySQL, HTML, React, Network",
        "MongoDB, Java, Redux, Node",
      ],
      answer: 0,
      explanation:
        "MERN stands for MongoDB, Express.js, React.js and Node.js.",
    },
    {
      q: "React ka use kis liye hota hai?",
      options: [
        "Building user interfaces",
        "Storing database records",
        "Managing operating systems",
      ],
      answer: 0,
      explanation:
        "React is used to build interactive user interfaces.",
    },
    {
      q: "Node.js kya hai?",
      options: [
        "JavaScript runtime",
        "Database",
        "CSS framework",
      ],
      answer: 0,
      explanation:
        "Node.js runs JavaScript outside the browser.",
    },
    {
      q: "MongoDB kis type ka database hai?",
      options: [
        "NoSQL document database",
        "Programming language",
        "Browser",
      ],
      answer: 0,
      explanation:
        "MongoDB is a NoSQL database that stores documents.",
    },
    {
      q: "Express.js kis par built hai?",
      options: ["Node.js", "MongoDB", "CSS"],
      answer: 0,
      explanation:
        "Express.js is a web framework built on Node.js.",
    },
  ],
};

/* =========================================
   COMMON SKILL DETAILS
========================================= */

const commonSkills = Object.fromEntries(
  Object.entries(skillContent).map(([id, content]) => [
    id,
    {
      title: content.title,
      subtitle: content.subtitle,
      description: content.description,
      topics: content.sections.map((section) => section.title),
    },
  ])
);

function getCourseModules(course) {
  const possibleModules =
    course?.modules ||
    course?.curriculum ||
    course?.sections ||
    course?.content ||
    [];

  if (!Array.isArray(possibleModules) || !possibleModules.length) {
    return defaultModules;
  }

  return possibleModules.map((module, index) => {
    const topics = Array.isArray(module.topics)
      ? module.topics
      : Array.isArray(module.lessons)
        ? module.lessons
        : [];

    return {
      title: module.title || module.name || `Module ${index + 1}`,
      description:
        module.description || "Explore this learning module.",
      topics: topics.map((topic) =>
        typeof topic === "string"
          ? topic
          : topic.title || topic.name || "Learning Topic"
      ),
    };
  });
}

/* =========================================
   BEGINNER LEARNING CONTENT COMPONENT
========================================= */

function BeginnerSkillGuide({ content }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [activeCommand, setActiveCommand] = useState(0);

  const questions = content.quiz || [];

  const score = questions.filter(
    (question, index) => answers[index] === question.answer
  ).length;

  const copyText = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied successfully!");
    } catch {
      alert("Please copy the text manually.");
    }
  };

  return (
    <section className="gh-guide">
      <div className="gh-intro">
        <span className="gh-label">
          BEGINNER LEARNING MODULE
        </span>

        <h2>{content.title} – Complete Beginner Guide</h2>

        <p>{content.description}</p>

        <div className="gh-intro-tags">
          <span>Beginner Friendly</span>
          <span>Real World Examples</span>
          <span>Practical Learning</span>
        </div>
      </div>

      {/* LEARNING OBJECTIVES */}

      <div className="gh-section">
        <div className="gh-heading">
          <span>YOUR LEARNING JOURNEY</span>
          <h2>What will you learn?</h2>
          <p>Start with basic concepts and gradually build practical skills.</p>
        </div>

        <div className="gh-company-grid">
          {[
            ["📘", "Understand Basics"],
            ["💡", "Learn Concepts"],
            ["🔍", "See Examples"],
            ["🛠️", "Practise Skills"],
            ["🏢", "Industry Knowledge"],
            ["🎯", "Test Your Learning"],
          ].map(([icon, title]) => (
            <div className="gh-company-card" key={title}>
              <span>{icon}</span>
              <strong>{title}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* CONCEPT LEARNING */}

      <div className="gh-section">
        <div className="gh-heading">
          <span>01 · STEP BY STEP LEARNING</span>
          <h2>Explore the Concepts</h2>
          <p>
            Select a topic to understand its meaning and practical use.
          </p>
        </div>

        <div className="gh-term-grid">
          {content.sections.map((section, index) => (
            <button
              key={section.title}
              className={`gh-term-card ${
                activeSection === index ? "active" : ""
              }`}
              onClick={() => setActiveSection(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{section.title}</strong>
              <small>Explore topic ↗</small>
            </button>
          ))}
        </div>

        <div className="gh-term-detail">
          <span>CONCEPT EXPLAINED</span>

          <h3>{content.sections[activeSection].title}</h3>

          <p>
            <strong>What is it?</strong>
          </p>

          <p>{content.sections[activeSection].definition}</p>

          <p>
            <strong>Real-life example:</strong>
          </p>

          <p>{content.sections[activeSection].example}</p>

          <p>
            <strong>How it works:</strong>
          </p>

          <div className="gh-practical">
            {content.sections[activeSection].steps.map(
              (step, index) => (
                <div className="gh-practical-step" key={step}>
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <strong>{step}</strong>
                  </div>
                </div>
              )
            )}
          </div>

          {content.sections[activeSection].command && (
            <div>
              <p><strong>Example command:</strong></p>
              <pre>
                <code>
                  {content.sections[activeSection].command}
                </code>
              </pre>
            </div>
          )}

          <p>
            <strong>Remember:</strong>
          </p>

          <p>{content.sections[activeSection].takeaway}</p>

          <div className="gh-intro-tags">
            <button
              onClick={() =>
                setActiveSection(
                  Math.max(0, activeSection - 1)
                )
              }
              disabled={activeSection === 0}
            >
              ← Previous
            </button>

            <button
              onClick={() =>
                setActiveSection(
                  Math.min(
                    content.sections.length - 1,
                    activeSection + 1
                  )
                )
              }
              disabled={
                activeSection === content.sections.length - 1
              }
            >
              Next Topic →
            </button>
          </div>
        </div>
      </div>

      {/* COMMANDS */}

      {content.commands?.length > 0 && (
        <div className="gh-section">
          <div className="gh-heading">
            <span>02 · PRACTICAL REFERENCE</span>
            <h2>Important Commands</h2>
            <p>Learn commonly used commands and their purpose.</p>
          </div>

          <div className="gh-command-list">
            {content.commands.map(([command, meaning]) => (
              <div className="gh-command-row" key={command}>
                <code>{command}</code>
                <span>{meaning}</span>
                <button onClick={() => copyText(command)}>
                  Copy
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PRACTICAL ACTIVITIES */}

      <div className="gh-section">
        <div className="gh-heading">
          <span>03 · HANDS-ON PRACTICE</span>
          <h2>Try These Practical Activities</h2>
          <p>Apply what you have learned through small tasks.</p>
        </div>

        <div className="gh-practical">
          {content.practical.map((task, index) => (
            <div className="gh-practical-step" key={task}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <strong>{task}</strong>
                <p>Complete this activity and practise the concept.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INDUSTRY APPLICATION */}

      <div className="gh-section">
        <div className="gh-heading">
          <span>04 · INDUSTRY KNOWLEDGE</span>
          <h2>How this skill is used in companies</h2>
        </div>

        <div className="gh-company-grid">
          {[
            ["👥", "Team Collaboration"],
            ["📋", "Daily Workflows"],
            ["🏢", "Professional Projects"],
            ["🚀", "Product Delivery"],
            ["🔍", "Quality Improvement"],
            ["📈", "Career Growth"],
          ].map(([icon, title]) => (
            <div className="gh-company-card" key={title}>
              <span>{icon}</span>
              <strong>{title}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* QUIZ */}

      {questions.length > 0 && (
        <div className="gh-section gh-quiz-section">
          <div className="gh-heading">
            <span>05 · TEST YOUR KNOWLEDGE</span>
            <h2>{content.title} Beginner Quiz</h2>
            <p>Answer all questions to check your understanding.</p>
          </div>

          {questions.map((question, index) => (
            <div className="gh-question" key={index}>
              <h4>
                {index + 1}. {question.q}
              </h4>

              <div className="gh-options">
                {question.options.map((option, optionIndex) => (
                  <button
                    key={option}
                    disabled={submitted}
                    className={[
                      answers[index] === optionIndex ? "selected" : "",
                      submitted && question.answer === optionIndex
                        ? "correct"
                        : "",
                      submitted &&
                      answers[index] === optionIndex &&
                      answers[index] !== question.answer
                        ? "wrong"
                        : "",
                    ].join(" ")}
                    onClick={() =>
                      setAnswers((previous) => ({
                        ...previous,
                        [index]: optionIndex,
                      }))
                    }
                  >
                    {option}
                  </button>
                ))}
              </div>

              {submitted && (
                <div className="gh-explanation">
                  <strong>
                    {answers[index] === question.answer
                      ? "✓ Correct!"
                      : "✗ Incorrect"}
                  </strong>

                  <p>{question.explanation}</p>

                  {answers[index] !== question.answer && (
                    <small>
                      Correct answer: {question.options[question.answer]}
                    </small>
                  )}
                </div>
              )}
            </div>
          ))}

          {submitted ? (
            <div className="gh-result">
              <h3>
                Your Score: {score}/{questions.length}
              </h3>

              <p>
                {score === questions.length
                  ? "Excellent! You have understood all the concepts."
                  : "Good attempt! Revise the explanations and try again."}
              </p>

              <button
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
              >
                Try Again
              </button>
            </div>
          ) : (
            <button
              className="gh-submit"
              disabled={
                Object.keys(answers).length !== questions.length
              }
              onClick={() => setSubmitted(true)}
            >
              Submit Answers
            </button>
          )}
        </div>
      )}

      {/* FINAL REVISION */}

      <div className="gh-final-note">
        <span>🎯</span>
        <h2>Learning Complete!</h2>
        <p>
          You have explored the basic concepts, practical
          examples and industry applications of {content.title}.
          Practise the activities and revise the topics regularly
          to improve your understanding.
        </p>
      </div>
    </section>
  );
}

/* =========================================
   MERN STACK VISUAL GUIDE
========================================= */

function MernVisualGuide() {
  const [activeBranch, setActiveBranch] = useState("react");

  const selected = mernFlow.find(
    (item) => item.id === activeBranch
  );

  return (
    <section className="cd-section">
      <div className="cd-section-heading">
        <div>
          <span className="cd-eyebrow">FULL STACK ROADMAP</span>
          <h2>Explore the MERN Stack</h2>
          <p>Click a technology to understand its role.</p>
        </div>
      </div>

      <div className="cd-mern-flow">
        {mernFlow.map((item, index) => (
          <div className="cd-flow-part" key={item.id}>
            <button
              className={`cd-tech-node ${
                activeBranch === item.id ? "active" : ""
              }`}
              style={{ "--node-color": item.color }}
              onClick={() => setActiveBranch(item.id)}
            >
              <span className="cd-node-number">
                0{index + 1}
              </span>
              <strong>{item.name}</strong>
              <small>{item.subtitle}</small>
            </button>

            {index !== mernFlow.length - 1 && (
              <div className="cd-flow-arrow">→</div>
            )}
          </div>
        ))}
      </div>

      <div className="cd-branch-detail">
        <div className="cd-branch-icon">✦</div>
        <div>
          <span>SELECTED TECHNOLOGY</span>
          <h3>{selected.name}</h3>
          <p>{selected.detail}</p>
        </div>
      </div>

      <div className="cd-architecture">
        <h3>How a MERN application works</h3>

        <div className="cd-architecture-flow">
          <div className="cd-architecture-node">
            👤
            <strong>User</strong>
            <small>Interacts with application</small>
          </div>

          <span>↓</span>

          <div className="cd-architecture-node purple">
            ⚛️
            <strong>React</strong>
            <small>Frontend interface</small>
          </div>

          <span>↓</span>

          <div className="cd-architecture-node violet">
            🔌
            <strong>Express + Node</strong>
            <small>Backend and APIs</small>
          </div>

          <span>↓</span>

          <div className="cd-architecture-node green">
            🗄️
            <strong>MongoDB</strong>
            <small>Database</small>
          </div>
        </div>

        <div className="gh-term-detail">
          <span>SIMPLE EXPLANATION</span>
          <p>
            A user interacts with React. React sends a request
            to the backend. Express and Node process the request.
            MongoDB stores or retrieves data. The backend sends
            the response back to React.
          </p>
        </div>
      </div>
    </section>
  );
}

/* =========================================
   MAIN COURSE DETAILS
========================================= */

function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState({});
  const [expandedModule, setExpandedModule] = useState(0);

  const skill = commonSkills[courseId];
  const content = skillContent[courseId];
  const isMern = courseId === "mern-developer";

  useEffect(() => {
    let mounted = true;

    async function loadCourse() {
      if (skill || isMern) {
        setLoading(false);
        setError("");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const response = await getCourseById(courseId);

        if (!mounted) return;

        const data =
          response?.data?.course ||
          response?.data ||
          response?.course ||
          response;

        if (!data || typeof data !== "object") {
          throw new Error("Course information not found.");
        }

        setCourse(data);
      } catch (err) {
        if (mounted) {
          setError(err.message || "Unable to load course.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadCourse();

    return () => {
      mounted = false;
    };
  }, [courseId, skill, isMern]);

  const modules = useMemo(() => {
    if (content) {
      return content.sections.map((section) => ({
        title: section.title,
        description: section.definition,
        topics: [
          "Understand the concept",
          "Study the real-life example",
          "Learn how it works",
        ],
      }));
    }

    if (isMern) {
      return mernContent.sections.map((section) => ({
        title: section.title,
        description: section.definition,
        topics: [
          "Understand the concept",
          "Study the real-life example",
          "Learn how it works",
        ],
      }));
    }

    return skill
      ? [
          {
            title: skill.subtitle,
            description: skill.description,
            topics: skill.topics,
          },
        ]
      : getCourseModules(course);
  }, [content, isMern, skill, course]);

  const allTopics = useMemo(
    () =>
      modules.flatMap((module, moduleIndex) =>
        module.topics.map((topic, topicIndex) => ({
          id: `${moduleIndex}-${topicIndex}`,
          title: topic,
          moduleIndex,
        }))
      ),
    [modules]
  );

  const completedCount = allTopics.filter(
    (topic) => completed[topic.id]
  ).length;

  const totalTopics = allTopics.length;

  const progress = totalTopics
    ? Math.round((completedCount / totalTopics) * 100)
    : 0;

  const toggleTopic = (id) => {
    setCompleted((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  if (loading) {
    return (
      <div className="cd-state">
        <div className="cd-loader" />
        <h3>Preparing your learning space...</h3>
        <p>Getting your course ready.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cd-state">
        <div className="cd-state-icon">!</div>
        <h2>Unable to load course</h2>
        <p>{error}</p>

        <button
          className="cd-primary-btn"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>

        <button
          className="cd-back-btn"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    );
  }

  const title =
    content?.title ||
    (isMern ? mernContent.title : null) ||
    skill?.title ||
    course?.title ||
    course?.name ||
    "Learning Course";

  const description =
    content?.description ||
    (isMern ? mernContent.description : null) ||
    skill?.description ||
    course?.description ||
    "Build practical skills with guided learning and hands-on development.";

  return (
    <main className="cd-page">
      <div className="cd-background-orb cd-orb-one" />
      <div className="cd-background-orb cd-orb-two" />

      <div className="cd-container">
        <button
          className="cd-back-btn"
          onClick={() => navigate(-1)}
        >
          <span>←</span> Back to Learning
        </button>

        {/* HERO */}

        <section className="cd-hero">
          <div className="cd-hero-content">
            <span className="cd-eyebrow">
              7 CODE ARENA · TRAINING GROUND
            </span>

            <span className="cd-pill">
              ✦ Interactive Learning Experience
            </span>

            <h1>{title}</h1>
            <p>{description}</p>

            <div className="cd-hero-stats">
              <div>
                <strong>{totalTopics}</strong>
                <span>Learning Topics</span>
              </div>

              <div>
                <strong>{completedCount}</strong>
                <span>Completed</span>
              </div>

              <div>
                <strong>{progress}%</strong>
                <span>Your Progress</span>
              </div>
            </div>
          </div>

          <div className="cd-progress-visual">
            <div
              className="cd-progress-ring"
              style={{
                "--progress": `${progress * 3.6}deg`,
              }}
            >
              <div className="cd-progress-inner">
                <strong>{progress}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <div className="cd-floating-chip chip-one">
              ✦ Learn
            </div>

            <div className="cd-floating-chip chip-two">
              ⌘ Practice
            </div>

            <div className="cd-floating-chip chip-three">
              ✓ Grow
            </div>
          </div>
        </section>

        {/* SKILL CONTENT */}

        {content && <BeginnerSkillGuide content={content} />}

        {/* MERN CONTENT */}

        {isMern && (
          <>
            <MernVisualGuide />
            <BeginnerSkillGuide content={mernContent} />
          </>
        )}

        {/* PROGRESS */}

        <section className="cd-section cd-progress-section">
          <div className="cd-section-heading">
            <div>
              <span className="cd-eyebrow">YOUR JOURNEY</span>
              <h2>Learning Progress</h2>
            </div>

            <span className="cd-progress-label">
              {completedCount}/{totalTopics} Topics
            </span>
          </div>

          <div className="cd-progress-track">
            <div
              className="cd-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="cd-chart-grid">
            <div className="cd-chart-card">
              <div className="cd-chart-title">
                <span>Topic Completion</span>
                <span className="cd-chart-dot" />
              </div>

              <div className="cd-donut-wrap">
                <div
                  className="cd-donut"
                  style={{
                    "--chart-progress": `${progress}%`,
                  }}
                >
                  <div>
                    <strong>{progress}%</strong>
                    <span>Complete</span>
                  </div>
                </div>

                <div className="cd-chart-legend">
                  <span>
                    <i className="legend-complete" />
                    Completed ({completedCount})
                  </span>

                  <span>
                    <i className="legend-pending" />
                    Remaining ({totalTopics - completedCount})
                  </span>
                </div>
              </div>
            </div>

            <div className="cd-chart-card">
              <div className="cd-chart-title">
                <span>Module Overview</span>
                <span className="cd-chart-subtitle">
                  Topic distribution
                </span>
              </div>

              <div className="cd-bar-chart">
                {modules.map((module, index) => {
                  const done = module.topics.filter(
                    (_, topicIndex) =>
                      completed[`${index}-${topicIndex}`]
                  ).length;

                  const percent = module.topics.length
                    ? (done / module.topics.length) * 100
                    : 0;

                  return (
                    <div className="cd-bar-row" key={module.title}>
                      <div className="cd-bar-label">
                        <span>{module.title}</span>
                        <strong>
                          {done}/{module.topics.length}
                        </strong>
                      </div>

                      <div className="cd-bar-track">
                        <div
                          className="cd-bar-fill"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CURRICULUM */}

        <section className="cd-section">
          <div className="cd-section-heading">
            <div>
              <span className="cd-eyebrow">
                LEARN STEP BY STEP
              </span>

              <h2>Course Curriculum</h2>

              <p>
                Expand a module and mark topics complete as you learn.
              </p>
            </div>

            <span className="cd-curriculum-count">
              {modules.length} Modules
            </span>
          </div>

          <div className="cd-modules">
            {modules.map((module, index) => {
              const done = module.topics.filter(
                (_, topicIndex) =>
                  completed[`${index}-${topicIndex}`]
              ).length;

              const isOpen = expandedModule === index;

              return (
                <article
                  className={`cd-module ${
                    isOpen ? "expanded" : ""
                  }`}
                  key={`${module.title}-${index}`}
                >
                  <button
                    className="cd-module-header"
                    onClick={() =>
                      setExpandedModule(isOpen ? -1 : index)
                    }
                  >
                    <span className="cd-module-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="cd-module-info">
                      <strong>{module.title}</strong>
                      <small>{module.description}</small>
                    </span>

                    <span className="cd-module-progress">
                      {done}/{module.topics.length}
                    </span>

                    <span
                      className={`cd-chevron ${
                        isOpen ? "rotated" : ""
                      }`}
                    >
                      ⌄
                    </span>
                  </button>

                  {isOpen && (
                    <div className="cd-topic-list">
                      {module.topics.map((topic, topicIndex) => {
                        const id = `${index}-${topicIndex}`;

                        return (
                          <div
                            className={`cd-topic ${
                              completed[id] ? "topic-done" : ""
                            }`}
                            key={id}
                          >
                            <span className="cd-topic-icon">
                              {completed[id] ? "✓" : "◇"}
                            </span>

                            <span className="cd-topic-name">
                              {topic}
                            </span>

                            <button
                              className={`cd-complete-btn ${
                                completed[id] ? "done" : ""
                              }`}
                              onClick={() => toggleTopic(id)}
                            >
                              {completed[id]
                                ? "Completed"
                                : "Mark Complete"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* BOTTOM BANNER */}

        <section className="cd-bottom-banner">
          <div>
            <span className="cd-eyebrow">
              KEEP MOVING FORWARD
            </span>

            <h2>
              Every topic brings you closer to your goal.
            </h2>

            <p>
              Learn a concept, practise it and build something real.
            </p>
          </div>

          <div className="cd-banner-icon">🚀</div>
        </section>
      </div>
    </main>
  );
}

export default CourseDetails;
