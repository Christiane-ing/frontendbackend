import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/products")
      .then((res) => {
        console.log("API RESPONSE:", res.data);
        setProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => console.error("Erreur produits:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <p>Chargement des produits...</p>
      </div>
    );

  if (!products.length)
    return (
      <div className="container mt-5">
        <h4>Aucun produit trouvé.</h4>
      </div>
    );

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Nos Produits</h2>

      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm">

              {/* IMAGE */}
              {product.image_url ? (
                <img
                  src={
                    product.image_url.startsWith("http")
                      ? product.image_url
                      : `http://127.0.0.1:8000/storage/${product.image_url}`
                  }
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
              ) : (
                <div
                  className="bg-light d-flex align-items-center justify-content-center"
                  style={{ height: "200px" }}
                >
                  <span className="text-muted">Pas d'image</span>
                </div>
              )}

              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="text-muted">{product.description}</p>
                <p className="fw-bold">{parseFloat(product.price).toFixed(2)} €</p>

                <button className="btn btn-primary w-100"onClick={() => addToCart(product)}>
                  Ajouter au panier
                </button>
                
     
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
