import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function Navbar() {
  const loc = useLocation();
  const { cart } = useCart();
  const itemsCount = cart.reduce((s, it) => s + it.qty, 0);

  const linkStyle = (path) => ({
    textDecoration: "none",
    color: loc.pathname === path ? "var(--accent)" : "var(--muted)",
    fontWeight: 700,
    marginRight: 18,
  });

  return (
    <header style={{ padding: 14, background: "linear-gradient(90deg,#fff8f5,#fff2ea)", borderBottom: "1px solid rgba(0,0,0,0.03)" }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 12, background: "linear-gradient(135deg,var(--peach),#ffd9c6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#6b2b12"
          }}>MK</div>
          <div>
            <div style={{ fontWeight: 800 }}>Martina's Kitchen</div>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>Chennai-78 • +91 95513 27837</div>
          </div>
        </div>

        <nav style={{ display: "flex", alignItems: "center" }}>
          <Link style={linkStyle("/")} to="/">Home</Link>
          <Link style={linkStyle("/menu")} to="/menu">Menu</Link>
          <Link style={linkStyle("/cart")} to="/cart">Cart ({itemsCount})</Link>
          <Link style={linkStyle("/address")} to="/address">Checkout</Link>
        </nav>
      </div>
    </header>
  );
}
