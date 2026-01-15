// src/pages/admin/AdminProducts.jsx
import React, { useEffect, useState } from "react";
import adminApi from "../../services/adminAxios";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await adminApi.get("/admin/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Supprimer ce produit ?")) return;
    await adminApi.delete(`/admin/products/${id}`);
    load();
  };

  const create = async () => {
    const name = prompt("Nom du produit:");
    if (!name) return;
    const price = prompt("Prix (ex: 49.90):");
    if (!price) return;
    try {
      await adminApi.post("/admin/products", { name, price, description: "" });
      load();
    } catch (err) {
      alert("Erreur création");
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div>
      <h2>Produits</h2>
      <button className="btn btn-primary mb-3" onClick={create}>Ajouter un produit</button>

      <table className="table table-striped">
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Prix</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>
                <button className="btn btn-sm btn-danger me-2" onClick={() => remove(p.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
