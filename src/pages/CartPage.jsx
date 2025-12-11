import React from "react";
import { useCart } from "../hooks/useCart";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage() {
  const { cart, addToCart, removeFromCart, clearCart, total } = useCart();
  const navigate = useNavigate();

  const proceedToAddress = () => {
    navigate("/address");
  };

  return (
    <section>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>Your cart is empty — add delicious items from the menu.</p>
      ) : (
        <>
          <div style={{ display: "grid", gap: 12 }}>
            {cart.map(it => (
              <div key={it.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--card)", padding: 12, borderRadius: 10 }}>
                <div>
                  <div style={{ fontWeight: 800 }}>{it.name}</div>
                  <div style={{ color: "var(--muted)" }}>₹{it.price} × {it.qty}</div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => removeFromCart(it.id)} style={{ padding: "6px 8px", borderRadius: 8 }}>−</button>
                  <button onClick={() => addToCart({ id: it.id, name: it.name, price: it.price })} style={{ padding: "6px 8px", borderRadius: 8 }}>+</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 12, fontWeight: 800 }}>Total: ₹{total}</div>

          <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
            <button onClick={proceedToAddress} className="btn" style={{ background: "var(--accent)", color: "white" }}>Checkout</button>
            <button onClick={clearCart} className="btn" style={{ background: "#ffddd6" }}>Clear Cart</button>
          </div>
        </>
      )}

      <div style={{ marginTop: 18 }}>
        <Link to="/menu" className="btn" style={{ border: "2px solid var(--peach)", color: "#6b2b12" }}>Back to Menu</Link>
      </div>
    </section>
  );
}
