import React, { useEffect, useState } from "react";
import axios from "axios";

export default function SellerProducts() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get("http://127.0.0.1:8000/api/seller/products");
                setProducts(res.data);
            } catch (error) {
                console.error("Erreur chargement produits vendeur :", error);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>Mes produits</h2>

            {products.length === 0 ? (
                <p>Aucun produit trouvé</p>
            ) : (
                <ul>
                    {products.map((p) => (
                        <li key={p.id}>
                            {p.name} — {p.price} FCFA
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
