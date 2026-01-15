import React, { useEffect, useState } from "react";
import categoryAdmin from "../../services/categoryAdmin";
import { Link } from "react-router-dom";

export default function CategoryDashboard() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    categoryAdmin.all().then(res => setCategories(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Gestion des Catégories</h2>

      <div className="text-end mb-3">
        <Link className="btn btn-primary" to="/seller/categories/create">
          + Ajouter une catégorie
        </Link>
      </div>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Description</th>
            <th>Produits</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.description}</td>
              <td>{c.products_count ?? 0}</td>
              <td>
                <Link
                  to={`/seller/categories/${c.id}/edit`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Modifier
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => {
                    if (window.confirm("Supprimer cette catégorie ?")) {
                      categoryAdmin.delete(c.id).then(() =>
                        setCategories(categories.filter(x => x.id !== c.id))
                      );
                    }
                  }}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
