// src/pages/admin/AdminVendors.jsx
import React, { useEffect, useState } from "react";
import adminApi from "../../services/adminAxios";

export default function AdminVendors() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get("/admin/vendors");
      setVendors(res.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Supprimer ce vendeur ?")) return;
    await adminApi.delete(`/admin/vendors/${id}`);
    load();
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Vendeurs</h2>

      <table className="table">
        <thead><tr><th>ID</th><th>Nom</th><th>Email</th><th>Action</th></tr></thead>
        <tbody>
          {vendors.map(v => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.name}</td>
              <td>{v.email}</td>
              <td><button className="btn btn-sm btn-danger" onClick={() => remove(v.id)}>Supprimer</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
