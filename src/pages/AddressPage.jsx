import React, { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useNavigate } from "react-router-dom";

export default function AddressPage() {
  const { cart, total } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleNext() {
    if (!form.name || !form.phone || !form.address) {
      setError("Please fill name, phone and address.");
      return;
    }
    // store address in sessionStorage for payment step
    sessionStorage.setItem("orderAddress", JSON.stringify(form));
    navigate("/payment");
  }

  return (
    <section>
      <h2>Delivery Address</h2>
      {cart.length === 0 ? <p style={{ color: "var(--muted)" }}>Your cart is empty.</p> : (
        <>
          <div style={{ maxWidth: 600 }}>
            <label style={{ display: "block", marginBottom: 8 }}>Name</label>
            <input name="name" value={form.name} onChange={handleChange} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #eee", marginBottom: 10 }} />

            <label style={{ display: "block", marginBottom: 8 }}>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #eee", marginBottom: 10 }} />

            <label style={{ display: "block", marginBottom: 8 }}>Address</label>
            <textarea name="address" value={form.address} onChange={handleChange} rows={4} style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #eee", marginBottom: 10 }} />

            {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}

            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={handleNext} className="btn" style={{ background: "var(--accent)", color: "white" }}>Proceed to Payment</button>
              <button onClick={() => navigate("/cart")} className="btn" style={{ background: "#ffddd6" }}>Back to Cart</button>
            </div>

            <div style={{ marginTop: 12, color: "var(--muted)" }}>
              <div><strong>Order total:</strong> ₹{total}</div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
