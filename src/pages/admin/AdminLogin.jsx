import React, { useState } from "react";
import axios from "../../services/axios";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/admin/login", { email, password });

      localStorage.setItem("admin_token", res.data.token);
      localStorage.setItem("admin_role", "admin");

      window.location.href = "/admin/dashboard";
    } catch (err) {
      setError("Identifiants incorrects");
    }
  };

  return (
    <div className="container py-5">
      <h2>Connexion Administrateur</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={login} className="mt-3">
        <input className="form-control mb-2"
               type="email"
               placeholder="Email"
               onChange={(e) => setEmail(e.target.value)}
        />
        <input className="form-control mb-2"
               type="password"
               placeholder="Mot de passe"
               onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-primary">Se connecter</button>
      </form>
    </div>
  );
}
