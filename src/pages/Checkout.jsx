import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../services/api';

export default function Checkout() {
  const { items, total, clear } = useCart();
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  async function handleOrder() {
    if (items.length === 0) return alert('Panier vide');

    setLoading(true);
    try {
      const payload = {
        user_id: 1,
        items: items.map(i => ({
          product_id: i.product.id,
          quantity: i.quantity
        }))
      };

      await API.post('/orders', payload);

      clear();
      alert('Commande créée !');
      nav('/');
    } catch (err) {
      alert('Erreur lors de la commande');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h2 className="mb-4">Finaliser la commande</h2>

      <div className="card p-4">
        <h4>Total : {total.toFixed(2)} €</h4>
        <button
          className="btn btn-primary mt-3"
          disabled={loading}
          onClick={handleOrder}
        >
          {loading ? "En cours..." : "Valider la commande"}
        </button>
      </div>
    </div>
  );
}
