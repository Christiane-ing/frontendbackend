import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(console.error);
  }, [id]);

  if (!product) return <div className="container">Chargement...</div>;

  return (
    <div className="container">
      <div className="row">
        
        <div className="col-md-6">
          <img
            src={product.image_url || '/placeholder.png'}
            className="img-fluid rounded"
            alt={product.name}
          />
        </div>

        <div className="col-md-6">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <h4 className="text-primary fw-bold">{Number(product.price).toFixed(2)} €</h4>
          <p>Stock : {product.stock}</p>

          <div className="d-flex align-items-center mb-3">
            <button className="btn btn-outline-secondary" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
            <input
              type="number"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="form-control mx-2"
              style={{ width: "80px" }}
            />
            <button className="btn btn-outline-secondary" onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <button
            className="btn btn-success"
            onClick={() => add(product, qty)}
          >
            Ajouter au panier
          </button>
        </div>

      </div>
    </div>
  );
}
