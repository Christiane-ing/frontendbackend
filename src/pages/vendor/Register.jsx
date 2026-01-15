import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function RegisterVendor() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/vendor/register", form);
      localStorage.setItem("vendor_token", res.data.token);
      navigate("/seller/dashboard");
    } catch (error) {
      setMessage("Erreur lors de l'inscription");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center">Créer un compte vendeur</h2>

      {message && <div className="alert alert-danger">{message}</div>}

      <form onSubmit={submit}>
        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input className="form-control" name="name" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className="form-control" type="email" name="email" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label className="form-label">Mot de passe</label>
          <input className="form-control" type="password" name="password" onChange={handleChange} required />
        </div>

        <button className="btn btn-primary w-100">Créer mon compte</button>
      </form>
    </div>
  );
}
