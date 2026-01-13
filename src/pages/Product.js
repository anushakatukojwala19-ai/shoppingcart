import { useEffect, useState } from "react";
import api from "../components/api";

const Product = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    console.log("Product page mounted");
    loadCategories();
    loadProducts();
  }, []);

  const loadCategories = async () => {
    const res = await api.get("/categories");
    console.log("Categories:", res.data);
    setCategories(res.data);
  };

  const loadProducts = async (slug = null) => {
    const res = await api.get("/products", {
      params: { category: slug },
    });
    console.log("Products:", res.data);
    setProducts(res.data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>🛒 Products</h2>

      {/* Categories */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => loadProducts()}>All</button>

        {categories.map((c) => (
          <button key={c.id} onClick={() => loadProducts(c.slug)}>
            {c.name}
          </button>
        ))}
      </div>

      {/* Products */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {products.length === 0 && <p>No products found</p>}

        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: 10 }}>
            <img src={p.image_url} alt={p.name} width="100%" />
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
