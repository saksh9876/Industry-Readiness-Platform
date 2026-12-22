
import { useState } from "react";
import "./Resources.css";

const resources = [
  {
    id: 1,
    title: "MERN Stack Cheatsheet",
    description:
      "Complete notes covering MongoDB, Express.js, React, Node.js, REST API and authentication.",
    category: "Web Development",
    pages: 12,
    file: "/resources/MERN-STACK-CHEATSHEET.pdf",
    tags: ["MongoDB", "Express", "React", "Node.js"],
  },
];

function Resources() {
  const [selectedPDF, setSelectedPDF] = useState(null);

  return (
    <main className="resources-page">
      <section className="resources-hero">
        <div>
          <span className="resources-eyebrow">
            LEARNING LIBRARY
          </span>
          <h1>Study Resources</h1>
          <p>
            Explore useful notes and learning materials
            to strengthen your technical skills.
          </p>
        </div>

        <div className="resources-hero-icon">📚</div>
      </section>

      <section className="resources-summary">
        <div className="resources-summary-card">
          <span>📄</span>
          <div>
            <h3>{resources.length}</h3>
            <p>Available Resources</p>
          </div>
        </div>

        <div className="resources-summary-card">
          <span>📘</span>
          <div>
            <h3>PDF</h3>
            <p>Study Material Format</p>
          </div>
        </div>

        <div className="resources-summary-card">
          <span>🎯</span>
          <div>
            <h3>Technical</h3>
            <p>Learning Category</p>
          </div>
        </div>
      </section>

      <section className="resources-library">
        <div className="resources-heading">
          <div>
            <h2>Available Study Materials</h2>
            <p>Choose a resource to start learning.</p>
          </div>

          <span className="resources-count">
            {resources.length} Resource
          </span>
        </div>

        <div className="resources-grid">
          {resources.map((resource) => (
            <article
              className="resource-card"
              key={resource.id}
            >
              <div className="resource-card-top">
                <div className="resource-pdf-icon">
                  PDF
                </div>

                <span className="resource-available">
                  Available
                </span>
              </div>

              <span className="resource-category">
                {resource.category}
              </span>

              <h3>{resource.title}</h3>

              <p className="resource-description">
                {resource.description}
              </p>

              <div className="resource-tags">
                {resource.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="resource-meta">
                <span>📑 {resource.pages} Pages</span>
                <span>📁 PDF Document</span>
              </div>

              <div className="resource-actions">
                <button
                  type="button"
                  onClick={() => setSelectedPDF(resource)}
                  className="resource-view-btn"
                >
                  👁 View PDF
                </button>

                <a
                  href={resource.file}
                  download="MERN-STACK-CHEATSHEET.pdf"
                  className="resource-download-btn"
                >
                  ⬇ Download
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedPDF && (
        <div
          className="resource-modal-backdrop"
          onClick={() => setSelectedPDF(null)}
        >
          <div
            className="resource-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resource-modal-header">
              <div>
                <h2>{selectedPDF.title}</h2>
                <p>Study Material · PDF Document</p>
              </div>

              <button
                type="button"
                className="resource-modal-close"
                onClick={() => setSelectedPDF(null)}
                aria-label="Close PDF"
              >
                ✕
              </button>
            </div>

            <iframe
              src={selectedPDF.file}
              title={selectedPDF.title}
              className="resource-pdf-frame"
            />

            <div className="resource-modal-footer">
              <a
                href={selectedPDF.file}
                download="MERN-STACK-CHEATSHEET.pdf"
                className="resource-download-btn"
              >
                ⬇ Download PDF
              </a>

              <button
                type="button"
                className="resource-modal-close-btn"
                onClick={() => setSelectedPDF(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Resources;
