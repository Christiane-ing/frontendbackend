import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products")
      .then((res) => {
        // On prend seulement les 4 premiers produits
        const data = Array.isArray(res.data) ? res.data : [];
        setProducts(data.slice(0, 4));
      })
      .catch((err) => console.error("Erreur produits:", err));
  }, []);

  return (
    <div>

      {/* HERO SECTION */}
      <div
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(135deg, #007bff, #6610f2)",
        }}
      >
        <h1 className="display-4 fw-bold">Bienvenue chez DjoliShop.com</h1>
        <p className="lead mt-3">
          Soutenez les vendeurs locaux en achetant des produits près de chez vous.
        </p>
        <Link to="/products" className="btn btn-light btn-lg px-4 mt-3">
          Découvrir les produits
        </Link>
      </div>

      {/* CATEGORIES SECTION */}
      <div className="container mt-5">
        <h2 className="mb-4 text-center">Catégories</h2>
        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <div className="p-4 border rounded shadow-sm">
              <i className="bi bi-laptop display-4 text-primary"></i>
              <h5 className="mt-3">Électronique</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="p-4 border rounded shadow-sm">
              <i className="bi bi-phone display-4 text-warning"></i>
              <h5 className="mt-3">Téléphonie</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="p-4 border rounded shadow-sm">
              <i className="bi bi-house display-4 text-success"></i>
              <h5 className="mt-3">Maison</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="p-4 border rounded shadow-sm">
              <i className="bi bi-controller display-4 text-danger"></i>
              <h5 className="mt-3">Gaming</h5>
            </div>
          </div>

        </div>
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Produits populaires</h2>
        <div className="row">
          {products.map((product) => (
            <div className="col-md-3 mb-4" key={product.id}>
              <div className="card shadow-sm h-100">

                {product.image_url ? (
                  <img
                    src={
                      product.image_url.startsWith("http")
                        ? product.image_url
                        : `http://127.0.0.1:8000/storage/${product.image_url}`
                    }
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                    alt={product.name}
                  />
                ) : (
                  <div
                    className="bg-light d-flex align-items-center justify-content-center"
                    style={{ height: "200px" }}
                  >
                    <span className="text-muted">Pas d’image</span>
                  </div>
                )}

                <div className="card-body">
                  <h5>{product.name}</h5>
                  <p className="fw-bold">{parseFloat(product.price).toFixed(2)} €</p>
                  <Link to="/products" className="btn btn-outline-primary w-100">
                    Voir
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/products" className="btn btn-primary btn-lg px-4">
            Voir tous les produits
          </Link>
        </div>
      </div>

    </div>
  );
}
