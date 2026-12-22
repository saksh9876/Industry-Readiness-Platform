
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header({ darkMode, onToggleDarkMode }) {
  const menuItems = [
    { name: "Explore7", path: "/" },
    { name: "Battle/Arena", path: "/practice" },
    { name: "7Problem", path: "/7problem" },
    { name: "7Course", path: "/learning" },
    { name: "7Jobs", path: "/career" },
  ];

  return (
    <header className="website-header">
      <div className="website-header-inner">

        {/* 7CodeArena Logo */}
        <NavLink to="/7problem" className="website-brand">
          <img
            src="/7codearena-logo.png"
            alt="7CodeArena Logo"
            className="website-brand-logo"
            onError={(e) => {
              console.error(
                "Logo image not found:",
                e.currentTarget.src
              );
            }}
          />
        </NavLink>

        {/* Navigation */}
        <nav className="website-navigation">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `website-nav-link ${isActive ? "active" : ""}`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="website-header-actions">
          <button
            className="website-theme-button"
            onClick={onToggleDarkMode}
            title={darkMode ? "Light Mode" : "Dark Mode"}
            aria-label="Toggle theme"
            type="button"
          >
            {darkMode ? "☀" : "☾"}
          </button>

          <button
            className="website-premium-button"
            type="button"
          >
            <span>☆</span>
            Premium
          </button>
        </div>

      </div>
    </header>
  );
}

export default Header;
