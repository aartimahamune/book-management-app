import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";

export default function Sidebar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    fetch("http://localhost:8080/api/admin/logout", {
      method: "POST",
      credentials: "include",
    }).then(() => {
      navigate("/"); // redirect to login
    });
  };

  return (
    <>
      {/* Hamburger button (mobile only) */}
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>}

      {/* Sidebar itself */}
      <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <h2 className="sidebar-logo">ReadZone</h2>
        <nav>
          <NavLink
            to="/dashboard"
            className="sidebar-link"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/books"
            className="sidebar-link"
            onClick={() => setIsOpen(false)}
          >
            Books
          </NavLink>
          <button onClick={handleLogout} className="sidebar-link logout">
            Logout
          </button>
        </nav>
      </div>
    </>
  );
}
