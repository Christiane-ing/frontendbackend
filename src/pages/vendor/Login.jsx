import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function LoginVendor() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/vendor/login", form);
      localStorage.setItem("vendor_token", res.data.token); 
      navigate("/seller/dashboard");
    } catch (err) {
      setError("Identifiants incorrects");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h2 className="text-center">Connexion Vendeur</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={submit}>
        <div className="mb-3">
          <label>Email</label>
          <input className="form-control" type="email" name="email" onChange={handleChange} required />
        </div>

        <div className="mb-3">
          <label>Mot de passe</label>
          <input className="form-control" type="password" name="password" onChange={handleChange} required />
        </div>

        <button className="btn btn-primary w-100">Se connecter</button>
      </form>
    </div>
  );
}
