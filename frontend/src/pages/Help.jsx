
import React, { useState } from "react";
import "./Help.css";

const faqs = [
  {
    question: "How can I enroll in a course?",
    answer: "Open the Learning section, select a course and click Enroll."
  },
  {
    question: "How can I track my progress?",
    answer: "Visit your Dashboard to check your learning progress and activities."
  },
  {
    question: "Where can I find my certificates?",
    answer: "Open the Certificates section to view your available certificates."
  },
  {
    question: "How can I update my profile?",
    answer: "Go to Settings and update your profile information."
  },
  {
    question: "What should I do if a page is not working?",
    answer: "Refresh the page and try again. If the issue continues, contact support."
  }
];

function Help() {
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [success, setSuccess] = useState("");

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setSuccess("Please fill all fields.");
      return;
    }

    try {
      const previous = JSON.parse(
        localStorage.getItem("trainingGroundSupportRequests") || "[]"
      );

      localStorage.setItem(
        "trainingGroundSupportRequests",
        JSON.stringify([
          ...previous,
          { ...form, date: new Date().toISOString() }
        ])
      );

      setForm({ name: "", email: "", message: "" });
      setSuccess("Your support request has been saved.");
    } catch {
      setSuccess("Unable to save your request. Please try again.");
    }
  };

  return (
    <div className="help-page">
      <h1>Help & Support</h1>
      <p className="help-subtitle">
        Find answers and get help whenever you need it.
      </p>

      <section className="help-card">
        <h2>How can we help you?</h2>
        <input
          className="help-search"
          type="search"
          placeholder="Search your question..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section className="help-card">
        <h2>Frequently Asked Questions</h2>

        {filteredFaqs.length === 0 && (
          <p className="help-answer">No matching questions found.</p>
        )}

        {filteredFaqs.map((faq, index) => (
          <div className="faq-item" key={faq.question}>
            <button
              type="button"
              className="faq-question"
              onClick={() =>
                setActiveFaq(activeFaq === index ? null : index)
              }
            >
              {faq.question}
              <span>{activeFaq === index ? "−" : "+"}</span>
            </button>

            {activeFaq === index && (
              <p className="help-answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </section>

      <section className="help-card">
        <h2>Contact Support</h2>
        <p className="help-description">
          Describe your problem and submit your request.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Your Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            placeholder="Enter your email"
            required
          />

          <label>Describe Your Issue</label>
          <textarea
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            placeholder="Write your problem here..."
            rows="4"
            required
          />

          {success && <p className="help-message">{success}</p>}

          <button type="submit" className="help-submit">
            Submit Request
          </button>
        </form>
      </section>
    </div>
  );
}

export default Help;
