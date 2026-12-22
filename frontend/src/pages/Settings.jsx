
import React, { useEffect, useState } from "react";
import "./Settings.css";

const defaultSettings = {
  name: "",
  email: "",
  phone: "",
  emailNotifications: true,
  courseNotifications: true,
};

function Settings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedSettings = localStorage.getItem("trainingGroundSettings");

    if (savedSettings) {
      try {
        setSettings({
          ...defaultSettings,
          ...JSON.parse(savedSettings),
        });
      } catch {
        setSettings(defaultSettings);
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setMessage("");
  };

  const handleSave = (e) => {
    e.preventDefault();

    try {
      localStorage.setItem(
        "trainingGroundSettings",
        JSON.stringify(settings)
      );

      setMessage("Settings saved successfully!");
    } catch {
      setMessage("Unable to save settings. Please try again.");
    }
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    localStorage.setItem(
      "trainingGroundSettings",
      JSON.stringify(defaultSettings)
    );
    setMessage("Settings reset successfully!");
  };

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and preferences.</p>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <section className="settings-card">
          <h2>Profile Information</h2>
          <p className="settings-description">
            Update your personal information.
          </p>

          <div className="settings-form-grid">
            <div className="settings-field">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={settings.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </div>

            <div className="settings-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
            </div>
          </div>
        </section>

        <section className="settings-card">
          <h2>Notifications</h2>
          <p className="settings-description">
            Choose which notifications you want to receive.
          </p>

          <div className="settings-option">
            <div>
              <h3>Email Notifications</h3>
              <p>Receive important updates through email.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                name="emailNotifications"
                checked={settings.emailNotifications}
                onChange={handleChange}
              />
              <span></span>
            </label>
          </div>

          <div className="settings-option">
            <div>
              <h3>Course Notifications</h3>
              <p>Get updates about courses and learning activities.</p>
            </div>

            <label className="settings-switch">
              <input
                type="checkbox"
                name="courseNotifications"
                checked={settings.courseNotifications}
                onChange={handleChange}
              />
              <span></span>
            </label>
          </div>
        </section>

        {message && (
          <div className="settings-message" role="status">
            {message}
          </div>
        )}

        <div className="settings-actions">
          <button type="button" onClick={handleReset} className="reset-btn">
            Reset
          </button>

          <button type="submit" className="save-btn">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;
