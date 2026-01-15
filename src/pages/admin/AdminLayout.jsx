// src/pages/admin/AdminLayout.jsx
import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import "./admin.css";

export default function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <nav>
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/products">Produits</Link>
          <Link to="/admin/categories">Catégories</Link>
          <Link to="/admin/vendors">Vendeurs</Link>
          <Link to="/admin/orders">Commandes</Link>
          <a href="#" onClick={(e) => { e.preventDefault(); logout(); }} style={{color:'#fca5a5', marginTop:12, display:'block'}}>Déconnexion</a>
        </nav>
      </aside>

      <main className="admin-content">
        <div className="admin-topbar">
          <h3>Administration</h3>
          <div>
            <small>Connected as Admin</small>
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  );
}
