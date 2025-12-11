import React from "react";
import menuData from "../data/menuData";
import MenuItemCard from "../components/MenuItemCard";
import { useCart } from "../hooks/useCart";

export default function MenuPage() {
  const { addToCart } = useCart();

  return (
    <section>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h2 style={{ margin: 0 }}>Our Menu</h2>
      </div>

      <div style={{ display: "grid", gap: 16 }}>
        {menuData.map((cat) => (
          <div key={cat.category}>
            <h3 style={{ margin: "8px 0" }}>{cat.category}</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
              {cat.items.map(it => (
                <MenuItemCard key={it.id} item={it} onAdd={addToCart} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
