import React from "react";
import { Link } from "react-router-dom";

export default function SellerDashboard() {
  return (
    <div className="container mt-4">
      <h2>Tableau de bord Vendeur</h2>
      <p className="text-muted">
        Bienvenue dans votre espace de gestion.
      </p>

      <div className="list-group">
        <Link to="/seller/categories" className="list-group-item list-group-item-action">
          Gérer les Catégories
        </Link>
        <Link to="/" className="list-group-item list-group-item-action">
          Voir les Produits (Frontend)
        </Link>
      </div>
    </div>
  );
}
