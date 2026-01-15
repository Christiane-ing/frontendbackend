import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Commerce Local</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Accueil</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Produits</Link>
            </li>
            
            <li className="nav-item">
  <Link to="/cart" className="nav-link">
    <i className="bi bi-cart3" style={{ fontSize: "1.2rem" }}></i>
  </Link>
</li>


            <li className="nav-item">
              <Link className="nav-link" to="/seller">Dashboard</Link>
            </li>
            

          </ul>
        </div>
      </div>
    </nav>
  );
}
