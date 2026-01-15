import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: null,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/products/${id}`).then((res) => {
      setProduct(res.data);
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setProduct({ ...product, image: files[0] });
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", product.name);
    data.append("description", product.description);
    data.append("price", product.price);
    data.append("stock", product.stock);
    if (product.image instanceof File) {
      data.append("image", product.image);
    }

    try {
      await axios.post(`http://127.0.0.1:8000/api/products/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage("✅ Produit mis à jour avec succès !");
      setTimeout(() => navigate("/seller/products"), 1500);
    } catch (err) {
      console.error(err);
      setMessage("❌ Erreur lors de la mise à jour.");
    }
  };

  return (
    <div className="container mt-5">
      <h2>✏️ Modifier le produit</h2>
      {message && <div className="alert alert-info mt-3">{message}</div>}

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="mb-3">
          <label className="form-label">Nom du produit</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={product.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            name="description"
            className="form-control"
            value={product.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="form-label">Prix (€)</label>
          <input
            type="number"
            name="price"
            className="form-control"
            step="0.01"
            value={product.price}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Stock</label>
          <input
            type="number"
            name="stock"
            className="form-control"
            value={product.stock}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Nouvelle image (facultatif)</label>
          <input
            type="file"
            name="image"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <button className="btn btn-success" type="submit">
          💾 Enregistrer
        </button>
      </form>
    </div>
  );
}
