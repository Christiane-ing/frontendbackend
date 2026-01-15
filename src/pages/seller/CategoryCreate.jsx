import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import categoryAdmin from "../../services/categoryAdmin";

export default function CategoryCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "" });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    categoryAdmin.create(form).then(() => {
      alert("Catégorie ajoutée avec succès !");
      navigate("/seller/categories");
    });
  };

  return (
    <div className="container mt-4">
      <h2>Nouvelle Catégorie</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label>Nom</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            value={form.description}
            onChange={handleChange}
          />
        </div>
        <button className="btn btn-success">Créer</button>
      </form>
    </div>
  );
}
