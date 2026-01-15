import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">

      <div className="container">
        <div className="row">

          {/* LIENS UTILES */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Liens utiles</h5>
            <ul className="list-unstyled">
              <li><Link className="text-light text-decoration-none" to="/">Accueil</Link></li>
              <li><Link className="text-light text-decoration-none" to="/products">Produits</Link></li>
              <li><Link className="text-light text-decoration-none" to="/cart">Panier</Link></li>
              <li><Link className="text-light text-decoration-none" to="/seller/dashboard">Espace vendeur</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Contact</h5>
            <p className="mb-1"><i className="bi bi-geo-alt-fill me-2"></i> N'Djamena, Tchad</p>
            <p className="mb-1"><i className="bi bi-telephone-fill me-2"></i> +235 00 00 00 00 </p>
            <p className="mb-1"><i className="bi bi-envelope-fill me-2"></i> support@djolishop.com</p>
          </div>

          {/* RÉSEAUX SOCIAUX */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Réseaux sociaux</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-light fs-4"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-light fs-4"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-light fs-4"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-light fs-4"><i className="bi bi-youtube"></i></a>
            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        {/* COPYRIGHT */}
        <div className="text-center mt-3">
          <p className="mb-0">
            © {new Date().getFullYear()} Djoli Shop — Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
