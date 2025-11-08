import { useLocation } from "react-router-dom";
import axios from "axios";
import "../App.css";

export default function Payment() {
  const { state: item } = useLocation();

  const handleCheckout = async () => {
    try {
      const userEmail =
        JSON.parse(localStorage.getItem("user"))?.email ||
        prompt("Enter your email for confirmation:");

      const res = await axios.post("http://localhost:5000/api/payment/create-checkout-session", {
        items: [
          {
            name: item?.name || "Sandwich",
            price: item?.price || 120,
            quantity: 1,
          },
        ],
        userEmail,
      });

      window.location = res.data.url;
    } catch (error) {
      alert("Payment failed. Please try again.");
    }
  };

  return (
    <div className="center-container">
      <div className="main-box">
        <h2>Payment</h2>
        <p>You are paying for:</p>
        <p><b>{item.name}</b> — ₹{item.price}</p>
        <button className="btn" onClick={handleCheckout}>
          Pay with Stripe
        </button>
      </div>
    </div>
  );
}
