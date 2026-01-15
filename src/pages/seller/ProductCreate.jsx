import React, { useState } from "react";
import axios from "../../services/axios";

export default function ProductCreate() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    image: null,
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("description", form.description);
      data.append("price", form.price);
      data.append("stock", form.stock);
      if (form.image) data.append("image", form.image);

      await axios.post("/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus("Produit ajouté avec succès !");
    } catch (error) {
      console.error(error);
      setStatus("Erreur lors de l'ajout du produit.");
    }
  };

  return (
    <div className="container py-4">
      <h2>Ajouter un produit</h2>

      {status && <div className="alert alert-info">{status}</div>}

      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label>Nom</label>
          <input
            type="text"
            name="name"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="mb-3">
          <label>Prix (€)</label>
          <input
            type="number"
            name="price"
            step="0.01"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Stock</label>
          <input
            type="number"
            name="stock"
            className="form-control"
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Image</label>
          <input type="file" className="form-control" onChange={handleImage} />
        </div>

        <button className="btn btn-primary">Ajouter</button>
      </form>
    </div>
  );
}
