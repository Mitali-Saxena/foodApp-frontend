import { useEffect, useState } from "react";
import API, { setToken } from "../services/api";
import "../App.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t);
    API.get("/orders").then((r) => setOrders(r.data));
  }, []);

  return (
    <div className="center-container">
      <div className="main-box" style={{ width: "450px" }}>
        <h2>Your Orders</h2>
        {orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          orders.map((o) => (
            <div key={o._id} className="product-item">
              <div style={{ textAlign: "left" }}>
                <b>Order #{o._id.slice(-6)}</b>
                <p>Total: ₹{o.total}</p>
                <p>Paid: {o.paid ? "✅ Yes" : "❌ No"}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
