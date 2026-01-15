import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import categoryAdmin from "../../services/categoryAdmin";

export default function CategoryEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    categoryAdmin.find(id).then(res => setForm(res.data));
  }, [id]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    categoryAdmin.update(id, form).then(() => {
      alert("Catégorie mise à jour !");
      navigate("/seller/categories");
    });
  };

  if (!form.id && !form.name) return <div className="container">Chargement...</div>;

  return (
    <div className="container mt-4">
      <h2>Modifier la Catégorie</h2>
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
        <button className="btn btn-warning">Mettre à jour</button>
      </form>
    </div>
  );
}
