import { useEffect, useState } from "react";

export default function SellerProducts() {
    const [products, setProducts] = useState([]);
    const token = localStorage.getItem("vendorToken");

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/seller/products", {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => res.json())
            .then(setProducts);
    }, []);

    const deleteProduct = async (id) => {
        await fetch(`http://127.0.0.1:8000/api/vendor/products/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${token}` },
        });
        setProducts(products.filter((p) => p.id !== id));
    };

    return (
        <div className="container mt-4">
            <h2>Mes produits</h2>
            <div className="row">
                {products.map((product) => (
                    <div className="col-md-4" key={product.id}>
                        <div className="card mt-3">
                            <img src={product.image_url} className="card-img-top" />
                            <div className="card-body">
                                <h5>{product.name}</h5>
                                <p>{product.price} €</p>
                                <button className="btn btn-danger"
                                        onClick={() => deleteProduct(product.id)}>
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
