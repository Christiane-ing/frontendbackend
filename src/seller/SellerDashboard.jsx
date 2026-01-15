import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function SellerDashboard() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({ totalProducts: 0, totalSold: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/seller/products");
      setProducts(res.data);
      setStats({
        totalProducts: res.data.length,
        totalSold: 32, // exemple
      });
    } catch (error) {
      console.error("Erreur :", error);
    }
  };

  return (
    <div className="container-fluid" style={{ minHeight: "100vh" }}>
      <div className="row">

        {/* ==== SIDEBAR ==== */}
        <div className="col-md-3 col-lg-2 bg-dark text-white p-4" style={{ minHeight: "100vh" }}>
          <h3 className="mb-4">Vendeur</h3>
          <ul className="nav flex-column">
            <li className="nav-item mb-2"><Link className="nav-link text-white" to="/seller/dashboard">📊 Dashboard</Link></li>
            <li className="nav-item mb-2"><Link className="nav-link text-white" to="/seller/products">📦 Mes Produits</Link></li>
            <li className="nav-item mb-2"><Link className="nav-link text-white" to="/seller/products/create">➕ Ajouter un produit</Link></li>
            <li className="nav-item mt-4"><a className="nav-link text-danger" href="/">🚪 Déconnexion</a></li>
          </ul>
        </div>

        {/* ==== MAIN CONTENT ==== */}
        <div className="col-md-9 col-lg-10 p-5">

          <h1 className="mb-4">Tableau de bord vendeur</h1>

          {/* ==== STATS ==== */}
          <div className="row mb-4">
            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                <h4>{stats.totalProducts}</h4>
                <p>Total Produits</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                <h4>{stats.totalSold}</h4>
                <p>Produits Vendus</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow-sm bg-primary text-white">
                <h4>{stats.totalProducts - stats.totalSold}</h4>
                <p>Stock Restant</p>
              </div>
            </div>
          </div>

          {/* ==== PRODUCT LIST ==== */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Mes produits</h3>
            <Link to="/seller/products/create" className="btn btn-primary">➕ Ajouter un produit</Link>
          </div>

            
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Nom</th>
                  <th>Prix</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center p-4">Aucun produit trouvé</td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            width="50"
                            style={{ borderRadius: 5 }}
                          />
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>{product.name}</td>
                      <td>{product.price} €</td>
                      <td>{product.stock}</td>
                      <td>
                        <Link to={`/seller/products/edit/${product.id}`} className="btn btn-sm btn-warning me-2">Modifier</Link>
                        <button className="btn btn-sm btn-danger">Supprimer</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
