// src/pages/admin/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import adminApi from "../../services/adminAxios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, vendors: 0, orders: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    adminApi.get("/admin/stats")
      .then(res => { if (mounted) setStats(res.data); })
      .catch(() => {})
      .finally(() => { if (mounted) setLoading(false); });
    return () => (mounted = false);
  }, []);

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Tableau de bord</h1>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Produits</h5>
            <p className="fs-3">{stats.products}</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Vendeurs</h5>
            <p className="fs-3">{stats.vendors}</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Commandes</h5>
            <p className="fs-3">{stats.orders}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
