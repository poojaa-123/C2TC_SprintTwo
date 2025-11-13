// src/components/AddAdmin.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminService from "../services/AdminService";
import "../form.css";

function AddAdmin() {
  const [admin, setAdmin] = useState({
    id: "",
    name: "",
    email: "",
    role: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!admin.id || !admin.name || !admin.email || !admin.role) {
      alert("Please fill all fields");
      return;
    }

    AdminService.addAdmin(admin);
    alert("Admin added successfully!");
    navigate("/admin-list");
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Add New Admin</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="id"
          className="form-input"
          placeholder="Enter Admin ID"
          value={admin.id}
          onChange={handleChange}
        />
        <input
          type="text"
          name="name"
          className="form-input"
          placeholder="Enter Name"
          value={admin.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          className="form-input"
          placeholder="Enter Email"
          value={admin.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="role"
          className="form-input"
          placeholder="Enter Role"
          value={admin.role}
          onChange={handleChange}
        />
        <button type="submit" className="form-button">
          Save Admin
        </button>
      </form>
    </div>
  );
}

export default AddAdmin;
