// src/components/EditAdmin.js
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminService from "../services/AdminService";
import "../form.css";

function EditAdmin() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [admin, setAdmin] = useState({ id: "", name: "", email: "", role: "" });

  useEffect(() => {
    const data = AdminService.getAdminById(id);
    if (data) setAdmin(data);
  }, [id]);

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    AdminService.updateAdmin(admin);
    alert("Admin updated successfully!");
    navigate("/admin-list");
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Edit Admin</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="id"
          className="form-input"
          value={admin.id}
          disabled
        />
        <input
          type="text"
          name="name"
          className="form-input"
          value={admin.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          className="form-input"
          value={admin.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="role"
          className="form-input"
          value={admin.role}
          onChange={handleChange}
        />
        <button type="submit" className="form-button">
          Update Admin
        </button>
      </form>
    </div>
  );
}

export default EditAdmin;
