import React, { useEffect, useState } from "react";
import axios from "../../services/axios";
import { Link } from "react-router-dom";


export default function ProductList() {
  const [products, setProducts] = useState([]);

  const load = async () => {
    const res = await axios.get("/seller/products");
    setProducts(res.data);
  };

  const remove = async (id) => {
    if (!confirm("Supprimer ce produit ?")) return;

    await axios.delete(`/products/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="container py-4">
      <h2>Vos produits</h2>

      <Link to="/seller/product/create" className="btn btn-primary my-3">
        Ajouter un produit
      </Link>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prix (€)</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price} €</td>
              <td>{p.stock}</td>
              <td>
                <Link
                  to={`/seller/product/${p.id}/edit`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Modifier
                </Link>

                <button
                  onClick={() => remove(p.id)}
                  className="btn btn-danger btn-sm"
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
