import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100">
        <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
          <img
            src={product.image_url || '/placeholder.png'}
            className="card-img-top"
            alt={product.name}
          />
          <div className="card-body">
            <h5 className="card-title">{product.name}</h5>
            <p className="card-text fw-bold">{Number(product.price).toFixed(2)} €</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
