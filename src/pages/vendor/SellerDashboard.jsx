import React from "react";
import { Link } from "react-router-dom";

export default function SellerDashboard() {
  return (
    <div className="container py-4">
      <h2 className="mb-4">Tableau de bord vendeur</h2>

      <div className="row g-4">
        {/* Produits */}
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h5 className="card-title">Produits</h5>
            <p className="text-muted">Gérez vos produits.</p>

            <Link to="/seller/products" className="btn btn-primary w-100">
              Gérer les produits
            </Link>

            <Link
              to="/seller/product/create"
              className="btn btn-outline-primary w-100 mt-2"
            >
              Ajouter un produit
            </Link>
          </div>
        </div>

        {/* Catégories */}
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h5 className="card-title">Catégories</h5>
            <p className="text-muted">Organisez vos produits par catégorie.</p>
            <Link to="/seller/categories" className="btn btn-success w-100">
              Gérer les catégories
            </Link>
          </div>
        </div>

        {/* Profil */}
        <div className="col-md-4">
          <div className="card shadow-sm p-3">
            <h5 className="card-title">Profil vendeur</h5>
            <p className="text-muted">Modifiez vos informations.</p>
            <Link to="/vendor/profile" className="btn btn-secondary w-100">
              Mon profil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
