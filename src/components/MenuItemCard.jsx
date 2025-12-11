import React from "react";

export default function MenuItemCard({ item, onAdd }) {
  return (
    <div style={{ background: "var(--card)", padding: 12, borderRadius: 12, boxShadow: "0 8px 20px rgba(11,17,22,0.04)" }}>
      <div style={{ fontWeight: 800 }}>{item.name}</div>
      <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 6 }}>{item.desc}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
        <div style={{ fontWeight: 800 }}>₹{item.price}</div>
        <button onClick={() => onAdd(item)} style={{ padding: "6px 10px", borderRadius: 8, border: "none", background: "var(--peach)", color: "#6b2b12", fontWeight: 700, cursor: "pointer" }}>
          Add
        </button>
      </div>
    </div>
  );
}