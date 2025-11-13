// src/components/Home.js
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="page-container">
      <h1>Welcome to Admin Management System</h1>
      <p>Manage admins easily with add, edit, and delete options.</p>
      <div className="home-links">
        <Link to="/admin-list" className="btn">Go to Admin List</Link>
        <Link to="/add-admin" className="btn">Add Admin</Link>
      </div>
    </div>
  );
}

export default Home;



