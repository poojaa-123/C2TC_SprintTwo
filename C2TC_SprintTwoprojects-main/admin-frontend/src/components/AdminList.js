// src/components/AdminList.js
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AdminService from "../services/AdminService";
import "../App.css";

function AdminList() {
  const [admins, setAdmins] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setAdmins(AdminService.getAllAdmins());
  }, []);

  const deleteAdmin = (id) => {
    AdminService.deleteAdmin(id);
    setAdmins(AdminService.getAllAdmins());
  };

  return (
    <div className="page-container">
      <h2>Admin List</h2>
      <button className="btn" onClick={() => navigate("/add-admin")}>
        Add Admin
      </button>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.length > 0 ? (
            admins.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.email}</td>
                <td>{a.role}</td>
                <td>
                  <button
                    className="btn edit"
                    onClick={() => navigate(`/edit-admin/${a.id}`)}
                  >
                    Edit
                  </button>
                  <button className="btn delete" onClick={() => deleteAdmin(a.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No admins found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminList;
