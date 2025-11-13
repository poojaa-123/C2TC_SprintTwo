// src/components/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../form.css";

function Login() {
  const [user, setUser] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user.username && user.password) {
      navigate("/home");
    } else {
      alert("Enter valid credentials!");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Admin Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          className="form-input"
          placeholder="Enter Username"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />
        <input
          type="password"
          name="password"
          className="form-input"
          placeholder="Enter Password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        <button type="submit" className="form-button">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
