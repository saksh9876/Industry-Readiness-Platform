
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const mainMenu = [
    { name: "Dashboard", path: "/7problem" },
    { name: "Training Ground", path: "/training-ground" },
    { name: "Learning Centre", path: "/learning" },
    { name: "Skill Tree", path: "/skill-tree" },
    { name: "Practice", path: "/practice" },
    { name: "Guidance", path: "/guidance" },
    { name: "Career Roadmap", path: "/career" },
    { name: "Certificates", path: "/certificates" },
  ];

  const learningMenu = [
    { name: "Study Resources", path: "/resources" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>7CodeArena</h2>
        <p>Training Ground</p>
      </div>

      <nav className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        <ul>
          {mainMenu.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <p className="menu-heading">LEARNING LIBRARY</p>

        <ul>
          {learningMenu.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                📚 {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
