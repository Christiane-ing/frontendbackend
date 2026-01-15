// src/pages/admin/AdminCategories.jsx
import React, { useEffect, useState } from "react";
import adminApi from "../../services/adminAxios";

export default function AdminCategories() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get("/admin/categories");
      setCats(res.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    const name = prompt("Nom de la catégorie:");
    if (!name) return;
    await adminApi.post("/admin/categories", { name });
    load();
  };

  const remove = async (id) => {
    if (!confirm("Supprimer cette catégorie ?")) return;
    await adminApi.delete(`/admin/categories/${id}`);
    load();
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Catégories</h2>
      <button className="btn btn-success mb-3" onClick={create}>Ajouter</button>
      <ul className="list-group">
        {cats.map(c => (
          <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
            {c.name}
            <button className="btn btn-sm btn-danger" onClick={() => remove(c.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
