import { useState } from "react";

export default function AddProduct() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const token = localStorage.getItem("vendorToken");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", name);
        formData.append("price", price);
        formData.append("description", description);
        formData.append("image", image);

        const response = await fetch("http://127.0.0.1:8000/api/vendor/products", {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
            body: formData,
        });

        if (response.ok) alert("Produit ajouté !");
    };

    return (
        <div className="container mt-4">
            <h2>Ajouter un produit</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" className="form-control" placeholder="Nom"
                    onChange={(e) => setName(e.target.value)} />

                <input type="number" className="form-control mt-3" placeholder="Prix"
                    onChange={(e) => setPrice(e.target.value)} />

                <textarea className="form-control mt-3" placeholder="Description"
                    onChange={(e) => setDescription(e.target.value)} />

                <input type="file" className="form-control mt-3"
                    onChange={(e) => setImage(e.target.files[0])} />

                <button className="btn btn-primary mt-4">Ajouter</button>
            </form>
        </div>
    );
}
