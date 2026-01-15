import React, { useEffect, useState } from "react";
import axios from "../../services/axios";

export default function VendorProfile() {
  const [vendor, setVendor] = useState({});
  const [status, setStatus] = useState("");

  useEffect(() => {
    axios
      .get("/vendor/me")
      .then((res) => setVendor(res.data))
      .catch(() => setStatus("Impossible de charger le profil."));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("vendor_token");
    localStorage.removeItem("vendor_info");
    window.location.href = "/vendor/login";
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Profil du vendeur</h2>

      {status && <div className="alert alert-danger">{status}</div>}

      <div className="card p-3 shadow-sm">
        <h5>Nom</h5>
        <p>{vendor.name}</p>

        <h5>Email</h5>
        <p>{vendor.email}</p>

        <h5>Rôle</h5>
        <p>{vendor.role}</p>

        <button className="btn btn-danger mt-3" onClick={handleLogout}>
          Déconnexion
        </button>
      </div>
    </div>
  );
}
