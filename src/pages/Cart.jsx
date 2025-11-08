import { useLocation, useNavigate } from "react-router-dom";
import "../App.css";

export default function Cart() {
  const { state: item } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="center-container">
      <div className="main-box">
        <h2>Your Cart</h2>
        <div className="product-item">
          <span>{item.name}</span>
          <span>₹{item.price}</span>
        </div>
        <button
          className="btn"
          onClick={() => navigate("/payment", { state: item })}
        >
          Proceed to Pay
        </button>
      </div>
    </div>
  );
}
