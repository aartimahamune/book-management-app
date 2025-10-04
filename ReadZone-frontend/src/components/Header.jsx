import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Header.css";
import { getProfile, logout } from "../services/authService"; // ✅ use service

export default function Header({ title, hasSidebar }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [username, setUsername] = useState("Admin"); // default fallback
  const navigate = useNavigate();

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  // Fetch logged-in admin username
  useEffect(() => {
    getProfile()
      .then((data) => {
        setUsername(data.username);
      })
      .catch((err) => {
        console.error("Profile fetch error:", err);
        setUsername("Admin"); // fallback if error
      });
  }, []);

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  return (
    <header className={`header ${!hasSidebar ? "no-sidebar" : ""}`}>
      <h1 className="page-title">{title}</h1>

      <div className="header-actions">
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <div className="profile-section">
          <img
            src="admin-profile.jpeg"
            alt="Admin"
            className="profile-pic"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          />
          {dropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-username">{username}</div>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
