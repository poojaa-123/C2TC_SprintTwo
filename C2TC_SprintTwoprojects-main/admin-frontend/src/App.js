// src/App.js
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import AddAdmin from "./components/AddAdmin";
import EditAdmin from "./components/EditAdmin";
import AdminList from "./components/AdminList";
import "./App.css";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/add-admin" element={<AddAdmin />} />
        <Route path="/admin-list" element={<AdminList />} />
        <Route path="/edit-admin/:id" element={<EditAdmin />} />
      </Routes>
    </>
  );
}

export default App;
