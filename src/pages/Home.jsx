import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section style={{ padding: 12 }}>
      <div style={{ display: "flex", gap: 18, alignItems: "center", marginBottom: 18 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ marginTop: 0 }}>Warm meals. Fast delivery. Made with love.</h1>
          <p style={{ color: "var(--muted)" }}>Martina's Kitchen mixes South Indian classics, North Indian favourites and fast-food treats — cooked fresh and packed with care.</p>
          <div style={{ marginTop: 12 }}>
            <Link to="/menu" className="btn" style={{ background: "var(--accent)", color: "white" }}>Browse Menu</Link>
            <Link to="/cart" className="btn" style={{ marginLeft: 10, border: "2px solid var(--peach)", color: "#6b2b12" }}>View Cart</Link>
          </div>
        </div>
        <img
  alt="food"
  src="/food.jpeg"
  style={{ width: 320, borderRadius: 12, boxShadow: "0 10px 30px rgba(11,17,22,0.06)" }}
/>
      </div>
    </section>
  );
}
