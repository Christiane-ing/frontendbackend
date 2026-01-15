import React from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce(
    (acc, item) => acc + item.quantity * parseFloat(item.price),
    0
  );

  const handleStripeCheckout = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/payments/checkout", {
        cart,
      });
      window.location.href = response.data.url;
    } catch (error) {
      console.error("Erreur lors du paiement Stripe :", error);
      alert("Erreur lors de la création du paiement.");
    }
  };

  if (cart.length === 0)
    return (
      <div className="container mt-5 text-center">
        <h2>Votre panier est vide 🛒</h2>
        <p className="text-muted">Ajoutez des produits pour commencer vos achats.</p>
      </div>
    );

  return (
    <div className="container mt-5">
      <h2>🛍️ Votre panier</h2>

      <table className="table table-bordered align-middle mt-3">
        <thead className="table-dark">
          <tr>
            <th>Produit</th>
            <th>Quantité</th>
            <th>Prix unitaire</th>
            <th>Total</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{parseFloat(item.price).toFixed(2)} €</td>
              <td>{(item.quantity * parseFloat(item.price)).toFixed(2)} €</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="d-flex justify-content-between align-items-center mt-4">
        <h4>Total : {total.toFixed(2)} €</h4>
        <div>
          <button className="btn btn-outline-danger me-2" onClick={clearCart}>
            Vider le panier
          </button>
          <button className="btn btn-success" onClick={handleStripeCheckout}>
            💳 Payer avec Stripe
          </button>
        </div>
      </div>
    </div>
  );
}
