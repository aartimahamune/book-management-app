import React, { useState } from "react";
import "../styles/Login.css";
import { login } from "../services/authService";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const message = await login(username, password);
      toast.success(message); // success toast
      localStorage.setItem("adminLoggedIn", true);
      setTimeout(() => {
        window.location.href = "/dashboard"; // redirect after toast
      }, 1500); // 1.5s delay to show toast
    } catch (err) {
      toast.error(err.message); // error toast
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Welcome</h2>
        <p className="login-subtitle">Please login to continue</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      </div>

      {/* Toast Container */}
      <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}
