import axios from "axios";

const instance = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Ajouter automatiquement le token vendeur si présent
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("vendor_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;
