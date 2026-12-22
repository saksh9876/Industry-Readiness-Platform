
import { useEffect, useMemo, useState } from "react";
import "./Certificates.css";

const STORAGE_KEY = "trainingGroundCertificateProgress";
const APPROVAL_KEY = "certificateApprovals";

const requirements = [
  {
    id: "learning",
    title: "Learning Topics",
    description: "Complete all required MERN learning topics.",
  },
  {
    id: "assignments",
    title: "Practical Assignments",
    description: "Complete all required practical assignments.",
  },
  {
    id: "project",
    title: "Industry Project",
    description: "Build and test a working MERN application.",
  },
];

const certificateList = [
  {
    id: "CERT-MERN-2026",
    title: "MERN Stack Developer",
    category: "Full Stack Development",
    description: "Complete the MERN learning and project journey.",
    skills: ["MongoDB", "Express.js", "React.js", "Node.js"],
    requirement: "Complete all milestones and receive mentor approval.",
  },
  {
    id: "CERT-REACT-2026",
    title: "React.js Specialist",
    category: "Frontend Development",
    description: "Demonstrate practical React development skills.",
    skills: ["Components", "Props", "State", "Hooks", "Routing"],
    requirement: "Complete React learning, practical work and mentor review.",
  },
  {
    id: "CERT-BACKEND-2026",
    title: "Backend Developer",
    category: "Backend Development",
    description: "Demonstrate backend and API development skills.",
    skills: ["Node.js", "Express.js", "REST APIs", "MongoDB"],
    requirement: "Complete backend tasks and receive mentor approval.",
  },
  {
    id: "CERT-PROJECT-2026",
    title: "Industry Project Completion",
    category: "Practical Experience",
    description: "Successfully complete an industry-oriented project.",
    skills: ["Planning", "Development", "Testing", "Deployment"],
    requirement: "Submit a project and receive mentor approval.",
  },
];

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getStudentName() {
  const keys = ["studentName", "userName", "name", "user"];

  for (const key of keys) {
    try {
      const value = localStorage.getItem(key);
      if (!value) continue;

      const parsed = JSON.parse(value);

      if (typeof parsed === "string") return parsed;
      if (parsed?.fullName) return parsed.fullName;
      if (parsed?.name) return parsed.name;
    } catch {
      return localStorage.getItem(key);
    }
  }

  return "Student Name";
}

function Certificates() {
  const [progress, setProgress] = useState(() =>
    readJSON(STORAGE_KEY, {
      learning: false,
      assignments: false,
      project: false,
      githubUrl: "",
      liveUrl: "",
      submitted: false,
      submittedAt: null,
    })
  );

  const [approvals, setApprovals] = useState(() =>
    readJSON(APPROVAL_KEY, {})
  );

  const [studentName] = useState(getStudentName);
  const [activeTab, setActiveTab] = useState("all");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [message, setMessage] = useState("");
  const [verifyId, setVerifyId] = useState("");
  const [verifyMessage, setVerifyMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    const refreshApprovals = () => {
      setApprovals(readJSON(APPROVAL_KEY, {}));
    };

    window.addEventListener("focus", refreshApprovals);
    window.addEventListener("storage", refreshApprovals);

    return () => {
      window.removeEventListener("focus", refreshApprovals);
      window.removeEventListener("storage", refreshApprovals);
    };
  }, []);

  const allMilestonesComplete =
    progress.learning &&
    progress.assignments &&
    progress.project;

  const submitted = progress.submitted;

  const mernApproval = approvals["CERT-MERN-2026"];

  const mernEarned =
    mernApproval?.approved === true;

  const certificates = useMemo(() => {
    return certificateList.map((certificate) => {
      const approval = approvals[certificate.id];

      return {
        ...certificate,
        earned: approval?.approved === true,
        issueDate: approval?.approvedAt
          ? new Date(approval.approvedAt).toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
          : null,
      };
    });
  }, [approvals]);

  const earnedCertificates = certificates.filter(
    (item) => item.earned
  );

  const lockedCertificates = certificates.filter(
    (item) => !item.earned
  );

  const visibleCertificates =
    activeTab === "earned"
      ? earnedCertificates
      : activeTab === "locked"
      ? lockedCertificates
      : certificates;

  const completedCount = [
    progress.learning,
    progress.assignments,
    progress.project,
  ].filter(Boolean).length;

  const completion = Math.round((completedCount / 3) * 100);

  const updateProgress = (key, value) => {
    setProgress((previous) => ({
      ...previous,
      [key]: value,
    }));
    setMessage("");
  };

  const handleSubmitProject = (event) => {
    event.preventDefault();

    if (!allMilestonesComplete) {
      setMessage("Please complete all three milestones first.");
      return;
    }

    if (!progress.githubUrl.trim() || !progress.liveUrl.trim()) {
      setMessage("Please enter both GitHub and live project links.");
      return;
    }

    try {
      new URL(progress.githubUrl);
      new URL(progress.liveUrl);
    } catch {
      setMessage("Please enter valid project URLs.");
      return;
    }

    setProgress((previous) => ({
      ...previous,
      submitted: true,
      submittedAt: new Date().toISOString(),
    }));

    setMessage("Project submitted successfully! Waiting for mentor review.");
  };

  const handleVerify = () => {
    const id = verifyId.trim().toUpperCase();

    if (!id) {
      setVerifyMessage("Please enter a certificate ID.");
      return;
    }

    const found = certificates.find(
      (certificate) =>
        certificate.earned &&
        certificate.id.toUpperCase() === id
    );

    setVerifyMessage(
      found
        ? `Approved certificate: ${found.title}`
        : "Certificate not found in approved records."
    );
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="certificates-page">

      {/* HERO */}
      <section className="certificate-hero">
        <div className="certificate-hero-content">
          <div className="certificate-eyebrow">
            ✦ 7CODEARENA ACHIEVEMENTS
          </div>

          <h1>
            My <span>Certificates</span>
          </h1>

          <p>
            Build real skills, complete practical projects,
            get mentor approval and earn professional certificates.
          </p>

          <button
            className="certificate-primary-btn"
            onClick={() =>
              document
                .getElementById("certificate-process")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Start Your Journey →
          </button>
        </div>

        <div className="certificate-hero-art">
          <div className="hero-circle hero-circle-one"></div>
          <div className="hero-circle hero-circle-two"></div>

          <div className="hero-certificate-paper">
            <div className="hero-paper-star">✦</div>
            <div className="hero-paper-logo">7CodeArena</div>
            <div className="hero-paper-line"></div>
            <div className="hero-paper-title">CERTIFICATE</div>
            <div className="hero-paper-subtitle">OF ACHIEVEMENT</div>
            <div className="hero-paper-seal">★</div>
          </div>

          <div className="hero-floating-badge">
            🏆 Skill Based Achievement
          </div>
        </div>
      </section>

      {/* STATUS */}
      <section className="certificate-assessment-status">
        <div className="assessment-status-icon">
          {mernEarned ? "✓" : submitted ? "⏳" : "🎯"}
        </div>

        <div>
          <h3>
            {mernEarned
              ? "MERN Certificate Approved!"
              : submitted
              ? "Project Submitted for Review"
              : "Your MERN Certificate Journey"}
          </h3>

          <p>
            {mernEarned
              ? "Your mentor has approved your achievement. Your certificate is ready."
              : submitted
              ? "Your project is waiting for mentor review. Certificate will unlock after approval."
              : "Complete your learning, assignments and industry project to submit for mentor review."}
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="certificate-stats">
        <div className="certificate-stat-card">
          <div className="certificate-stat-icon purple">🏆</div>
          <div>
            <h2>{earnedCertificates.length}</h2>
            <p>Earned Certificates</p>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon blue">🔒</div>
          <div>
            <h2>{lockedCertificates.length}</h2>
            <p>Locked Certificates</p>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon orange">📚</div>
          <div>
            <h2>{completedCount}/3</h2>
            <p>Completed Milestones</p>
          </div>
        </div>

        <div className="certificate-stat-card">
          <div className="certificate-stat-icon green">📈</div>
          <div>
            <h2>{completion}%</h2>
            <p>Journey Progress</p>
          </div>
        </div>
      </section>

      {/* CERTIFICATE PROCESS */}
      <section
        className="certificate-process-section"
        id="certificate-process"
      >
        <div className="certificate-section-heading">
          <div>
            <span className="certificate-small-label">
              YOUR LEARNING JOURNEY
            </span>
            <h2>How to Earn Your Certificate</h2>
            <p>Complete these milestones to become eligible for review.</p>
          </div>
        </div>

        <div className="certificate-progress-track">
          <div
            className="certificate-progress-fill"
            style={{ width: `${completion}%` }}
          />
        </div>

        <div className="certificate-milestone-list">
          {requirements.map((item, index) => {
            const done = progress[item.id];

            return (
              <div
                className={`certificate-milestone ${
                  done ? "milestone-done" : ""
                }`}
                key={item.id}
              >
                <div className="milestone-number">
                  {done ? "✓" : `0${index + 1}`}
                </div>

                <div className="milestone-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="milestone-status">
                  {done ? "Completed" : "Pending"}
                </span>

                <label className="milestone-checkbox">
                  <input
                    type="checkbox"
                    checked={done}
                    disabled={submitted}
                    onChange={(event) =>
                      updateProgress(item.id, event.target.checked)
                    }
                  />
                  <span />
                </label>
              </div>
            );
          })}
        </div>

        <p className="certificate-demo-note">
          Note: These milestone checkboxes are currently for frontend
          demonstration. In production, completion should be verified
          from actual learning and assignment records.
        </p>
      </section>

      {/* PROJECT SUBMISSION */}
      <section className="certificate-submit-section">
        <div className="certificate-section-heading">
          <div>
            <span className="certificate-small-label">
              FINAL STEP
            </span>
            <h2>Submit Your Industry Project</h2>
            <p>
              Share your project repository and deployed application
              for mentor evaluation.
            </p>
          </div>
        </div>

        <form
          className="certificate-project-form"
          onSubmit={handleSubmitProject}
        >
          <div className="project-form-field">
            <label>GitHub Repository URL</label>
            <input
              type="url"
              placeholder="https://github.com/username/project"
              value={progress.githubUrl}
              disabled={submitted}
              onChange={(event) =>
                updateProgress("githubUrl", event.target.value)
              }
              required
            />
          </div>

          <div className="project-form-field">
            <label>Live Project URL</label>
            <input
              type="url"
              placeholder="https://your-project.com"
              value={progress.liveUrl}
              disabled={submitted}
              onChange={(event) =>
                updateProgress("liveUrl", event.target.value)
              }
              required
            />
          </div>

          {message && (
            <div className="certificate-form-message">
              {message}
            </div>
          )}

          {submitted ? (
            <div className="certificate-submitted-message">
              <span>✓</span>
              Project submitted. Waiting for mentor approval.
            </div>
          ) : (
            <button
              type="submit"
              className="certificate-primary-btn"
              disabled={!allMilestonesComplete}
            >
              Submit Project for Review →
            </button>
          )}
        </form>
      </section>

      {/* REVIEW STATUS */}
      <section className="certificate-review-section">
        <div className="review-icon">👨‍🏫</div>
        <div>
          <span className="certificate-small-label">
            MENTOR EVALUATION
          </span>

          <h2>Project Review Status</h2>

          <p>
            {!submitted
              ? "Complete all milestones and submit your project to request a review."
              : mernEarned
              ? "Your project has been approved. Your MERN certificate is unlocked."
              : "Your project has been submitted. Your mentor needs to review and approve it."}
          </p>

          <span
            className={`review-status-pill ${
              mernEarned
                ? "review-approved"
                : submitted
                ? "review-pending"
                : "review-not-submitted"
            }`}
          >
            {mernEarned
              ? "Approved"
              : submitted
              ? "Awaiting Mentor Review"
              : "Not Submitted"}
          </span>
        </div>
      </section>

      {/* CERTIFICATE GALLERY */}
      <section className="certificate-gallery-section">
        <div className="certificate-section-heading">
          <div>
            <span className="certificate-small-label">
              YOUR COLLECTION
            </span>
            <h2>Certificate Gallery</h2>
            <p>Certificates earned through practical achievements.</p>
          </div>

          <div className="certificate-filter">
            {["all", "earned", "locked"].map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="certificate-grid">
          {visibleCertificates.map((certificate, index) => (
            <article
              className={`certificate-card ${
                certificate.earned ? "earned-card" : "locked-card"
              }`}
              key={certificate.id}
            >
              <div className={`certificate-card-art art-${index % 4}`}>
                <div className="certificate-art-top">
                  <span>7CodeArena</span>
                  <span>✦</span>
                </div>

                <div className="certificate-art-middle">
                  <span>CERTIFICATE</span>
                  <strong>OF ACHIEVEMENT</strong>
                  <div className="certificate-art-divider" />
                  <small>{certificate.title}</small>
                </div>

                <div className="certificate-art-bottom">
                  ✦ 7CODEARENA ✦
                </div>

                {!certificate.earned && (
                  <div className="certificate-lock-overlay">
                    🔒
                  </div>
                )}
              </div>

              <div className="certificate-card-body">
                <div className="certificate-card-title-row">
                  <div>
                    <span className="certificate-category">
                      {certificate.category}
                    </span>
                    <h3>{certificate.title}</h3>
                  </div>

                  <span
                    className={`certificate-status ${
                      certificate.earned
                        ? "status-earned"
                        : "status-locked"
                    }`}
                  >
                    {certificate.earned ? "Earned" : "Locked"}
                  </span>
                </div>

                <p className="certificate-description">
                  {certificate.description}
                </p>

                {certificate.earned ? (
                  <div className="certificate-earned-info">
                    <span>✓ Mentor Approved</span>
                    <span>Issued: {certificate.issueDate}</span>
                  </div>
                ) : (
                  <div className="certificate-requirement">
                    <span>🔑 Unlock requirement</span>
                    <p>{certificate.requirement}</p>
                  </div>
                )}

                <div className="certificate-card-actions">
                  {certificate.earned ? (
                    <button
                      className="certificate-download-btn"
                      onClick={() =>
                        setSelectedCertificate(certificate)
                      }
                    >
                      View Certificate →
                    </button>
                  ) : (
                    <button
                      className="certificate-unlock-btn"
                      onClick={() =>
                        document
                          .getElementById("certificate-process")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      View Requirements →
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VERIFY */}
      <section className="certificate-verify-section">
        <div className="certificate-verify-icon">✓</div>

        <div className="certificate-verify-content">
          <span className="certificate-small-label">
            CERTIFICATE AUTHENTICITY
          </span>
          <h2>Verify a Certificate</h2>
          <p>
            Enter a certificate ID to check approved certificates
            available in the current browser records.
          </p>

          <div className="certificate-verify-form">
            <input
              type="text"
              placeholder="Enter Certificate ID"
              value={verifyId}
              onChange={(event) => {
                setVerifyId(event.target.value);
                setVerifyMessage("");
              }}
            />

            <button onClick={handleVerify}>
              Verify Certificate
            </button>
          </div>

          {verifyMessage && (
            <p className="certificate-verify-message">
              {verifyMessage}
            </p>
          )}
        </div>
      </section>

      {/* CERTIFICATE PREVIEW */}
      {selectedCertificate && (
        <div
          className="certificate-modal-backdrop"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="certificate-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="certificate-modal-close"
              onClick={() => setSelectedCertificate(null)}
            >
              ×
            </button>

            <div className="certificate-print-area">
              <div className="print-certificate-border">
                <div className="print-certificate-logo">
                  7CodeArena
                </div>

                <span className="print-certificate-label">
                  CERTIFICATE OF ACHIEVEMENT
                </span>

                <h1>{selectedCertificate.title}</h1>

                <p>This certificate is proudly presented to</p>

                <h2>{studentName}</h2>

                <p>
                  for successfully completing the required practical
                  learning and project evaluation at 7CodeArena.
                </p>

                <div className="print-skills">
                  {selectedCertificate.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <div className="print-certificate-footer">
                  <div>
                    <strong>{selectedCertificate.issueDate}</strong>
                    <span>Issue Date</span>
                  </div>

                  <div className="print-seal">★</div>

                  <div>
                    <strong>{selectedCertificate.id}</strong>
                    <span>Certificate ID</span>
                  </div>
                </div>

                <div className="print-certificate-brand">
                  7CodeArena – Training Ground
                </div>
              </div>
            </div>

            <div className="certificate-modal-actions">
              <button
                className="certificate-download-btn"
                onClick={handlePrint}
              >
                Print / Save PDF
              </button>

              <button
                className="certificate-view-btn"
                onClick={() => setSelectedCertificate(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="certificate-bottom-note">
        ✦ Learn. Build. Prove Your Skills. Get Certified.
      </div>
    </div>
  );
}

export default Certificates;
