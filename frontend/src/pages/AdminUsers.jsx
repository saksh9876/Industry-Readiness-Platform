
import { useMemo, useState } from "react";
import "./AdminUsers.css";

const initialUsers = [
  {
    id: 1,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    role: "Student",
    program: "Full Stack Development",
    status: "Active",
    joined: "2026-12-01",
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@example.com",
    role: "Mentor",
    program: "Web Development",
    status: "Active",
    joined: "2026-12-02",
  },
  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@example.com",
    role: "Student",
    program: "Frontend Development",
    status: "Inactive",
    joined: "2026-12-04",
  },
  {
    id: 4,
    name: "Neha Sharma",
    email: "neha@example.com",
    role: "Trainer",
    program: "MERN Stack",
    status: "Active",
    joined: "2026-12-05",
  },
  {
    id: 5,
    name: "Arjun Verma",
    email: "arjun@example.com",
    role: "Admin",
    program: "Platform Management",
    status: "Active",
    joined: "2026-12-06",
  },
];

const emptyForm = {
  name: "",
  email: "",
  role: "Student",
  program: "",
};

function AdminUsers() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [viewUser, setViewUser] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const stats = useMemo(() => ({
    total: users.length,
    active: users.filter((user) => user.status === "Active").length,
    students: users.filter((user) => user.role === "Student").length,
    mentors: users.filter((user) => user.role === "Mentor").length,
  }), [users]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const searchMatch =
        `${user.name} ${user.email} ${user.role} ${user.program}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const roleMatch =
        roleFilter === "All" || user.role === roleFilter;

      const statusMatch =
        statusFilter === "All" || user.status === statusFilter;

      return searchMatch && roleMatch && statusMatch;
    });
  }, [users, search, roleFilter, statusFilter]);

  const openAddModal = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      program: user.program,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailExists = users.some(
      (user) =>
        user.email.toLowerCase() === form.email.trim().toLowerCase() &&
        user.id !== editingUser?.id
    );

    if (emailExists) {
      setMessage("This email address is already registered.");
      return;
    }

    if (editingUser) {
      setUsers((previous) =>
        previous.map((user) =>
          user.id === editingUser.id
            ? { ...user, ...form, name: form.name.trim(), email: form.email.trim() }
            : user
        )
      );
      setMessage("User details updated successfully.");
    } else {
      const newUser = {
        id: Date.now(),
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        program: form.program.trim() || "Not assigned",
        status: "Active",
        joined: new Date().toISOString().slice(0, 10),
      };

      setUsers((previous) => [newUser, ...previous]);
      setMessage("New user added successfully.");
    }

    closeModal();
  };

  const toggleStatus = (id) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id
          ? {
              ...user,
              status: user.status === "Active" ? "Inactive" : "Active",
            }
          : user
      )
    );
    setMessage("User status updated.");
  };

  const deleteUser = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    setUsers((previous) => previous.filter((user) => user.id !== id));
    setMessage("User deleted successfully.");
  };

  return (
    <div className="dashboard-content users-page">
      <div className="users-heading">
        <div>
          <span className="users-eyebrow">ADMINISTRATION / USERS</span>
          <h1>User Management</h1>
          <p>Manage platform members, roles and account access.</p>
        </div>

        <button className="users-add-btn" onClick={openAddModal}>
          <span>＋</span> Add New User
        </button>
      </div>

      {message && (
        <div className="users-message" role="status">
          <span>{message}</span>
          <button onClick={() => setMessage("")} aria-label="Close message">
            ×
          </button>
        </div>
      )}

      <div className="users-stats-grid">
        <div className="users-stat-card">
          <div className="users-stat-icon purple">♙</div>
          <div>
            <p>Total Users</p>
            <h2>{stats.total}</h2>
            <span>Registered accounts</span>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon green">✓</div>
          <div>
            <p>Active Users</p>
            <h2>{stats.active}</h2>
            <span>Active accounts</span>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon blue">♧</div>
          <div>
            <p>Students</p>
            <h2>{stats.students}</h2>
            <span>Registered learners</span>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon orange">✧</div>
          <div>
            <p>Mentors</p>
            <h2>{stats.mentors}</h2>
            <span>Available mentors</span>
          </div>
        </div>
      </div>

      <section className="users-table-section">
        <div className="users-table-heading">
          <div>
            <h2>All Platform Users</h2>
            <p>View and manage registered platform accounts.</p>
          </div>
          <span className="users-count">{filteredUsers.length} users</span>
        </div>

        <div className="users-filters">
          <div className="users-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search name, email or program..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            aria-label="Filter by role"
          >
            <option value="All">All Roles</option>
            <option value="Student">Student</option>
            <option value="Trainer">Trainer</option>
            <option value="Mentor">Mentor</option>
            <option value="Admin">Admin</option>
            <option value="Program Coordinator">Program Coordinator</option>
            <option value="Team Leader">Team Leader</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="users-table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>USER</th>
                <th>ROLE</th>
                <th>TRAINING PROGRAM</th>
                <th>JOINED DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="users-person">
                        <div className="users-avatar">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{user.name}</strong>
                          <span>{user.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`users-role role-${user.role.toLowerCase().replaceAll(" ", "-")}`}>
                        {user.role}
                      </span>
                    </td>

                    <td>{user.program}</td>
                    <td>{user.joined}</td>

                    <td>
                      <span className={`users-status ${user.status.toLowerCase()}`}>
                        <i />
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <div className="users-actions">
                        <button
                          title="View user"
                          onClick={() => setViewUser(user)}
                        >
                          View
                        </button>
                        <button
                          title="Edit user"
                          onClick={() => openEditModal(user)}
                        >
                          Edit
                        </button>
                        <button
                          title="Change account status"
                          onClick={() => toggleStatus(user.id)}
                        >
                          {user.status === "Active" ? "Disable" : "Enable"}
                        </button>
                        <button
                          className="users-delete-action"
                          title="Delete user"
                          onClick={() => deleteUser(user.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="users-empty">
                    <div>⌕</div>
                    <strong>No users found</strong>
                    <span>Try changing your search or filters.</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <div className="users-footer-note">
        <span>♧</span>
        <p>
          User roles control access to platform features. Only authorized
          administrators should change account permissions.
        </p>
      </div>

      {showModal && (
        <div className="users-modal-overlay" onClick={closeModal}>
          <div
            className="users-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="users-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="users-modal-heading">
              <div>
                <span>USER ACCOUNT</span>
                <h2 id="users-modal-title">
                  {editingUser ? "Edit User" : "Add New User"}
                </h2>
                <p>Enter the account information below.</p>
              </div>
              <button onClick={closeModal} aria-label="Close modal">×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Full Name
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  maxLength={80}
                />
              </label>

              <label>
                Email Address
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                />
              </label>

              <label>
                User Role
                <select name="role" value={form.role} onChange={handleChange}>
                  <option>Student</option>
                  <option>Trainer</option>
                  <option>Mentor</option>
                  <option>Admin</option>
                  <option>Program Coordinator</option>
                  <option>Team Leader</option>
                </select>
              </label>

              <label>
                Training Program
                <input
                  name="program"
                  value={form.program}
                  onChange={handleChange}
                  placeholder="e.g. Full Stack Development"
                />
              </label>

              <div className="users-modal-actions">
                <button type="button" className="users-cancel-btn" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="users-save-btn">
                  {editingUser ? "Save Changes" : "Add User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewUser && (
        <div className="users-modal-overlay" onClick={() => setViewUser(null)}>
          <div
            className="users-modal users-view-modal"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="users-modal-heading">
              <div>
                <span>ACCOUNT DETAILS</span>
                <h2>User Profile</h2>
              </div>
              <button onClick={() => setViewUser(null)} aria-label="Close details">
                ×
              </button>
            </div>

            <div className="users-view-profile">
              <div className="users-avatar large">
                {viewUser.name.charAt(0).toUpperCase()}
              </div>
              <h3>{viewUser.name}</h3>
              <p>{viewUser.email}</p>
            </div>

            <div className="users-detail-list">
              <div><span>User ID</span><strong>{viewUser.id}</strong></div>
              <div><span>Role</span><strong>{viewUser.role}</strong></div>
              <div><span>Program</span><strong>{viewUser.program}</strong></div>
              <div><span>Joined Date</span><strong>{viewUser.joined}</strong></div>
              <div><span>Account Status</span><strong>{viewUser.status}</strong></div>
            </div>

            <button
              className="users-save-btn users-view-close"
              onClick={() => setViewUser(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;
