import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Menu() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div className="center-container">
      <div className="main-box" style={{ width: "400px" }}>
        <h2>Menu</h2>
        {products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          products.map((p) => (
            <div key={p._id} className="product-item">
              <span>{p.name}</span>
              <button
                className="btn"
                onClick={() => navigate("/cart", { state: p })}
                style={{ width: "120px", padding: "6px" }}
              >
                Add ₹{p.price}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
