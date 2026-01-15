// src/pages/admin/AdminOrders.jsx
import React, { useEffect, useState } from "react";
import adminApi from "../../services/adminAxios";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    adminApi.get("/admin/orders").then(res => setOrders(res.data)).catch(()=>{});
  }, []);

  return (
    <div>
      <h2>Commandes</h2>
      {orders.length === 0 ? <p>Aucune commande</p> : (
        <div>
          {orders.map(o => (
            <div key={o.id} className="card mb-3 p-2">
              <div className="d-flex justify-content-between">
                <div><strong>Commande #{o.id}</strong> — {o.created_at}</div>
                <div>Montant: {o.total ?? "—"} €</div>
              </div>
              <div className="mt-2">
                <ul>
                  {(o.products || []).map(p => (
                    <li key={p.id}>{p.name} x {p.pivot?.quantity ?? 1}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
