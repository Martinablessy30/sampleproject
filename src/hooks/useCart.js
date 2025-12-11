import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]); // array of {id,name,price,qty}

  function addToCart(item) {
    setCart(prev => {
      const found = prev.find((p) => p.id === item.id);
      if (found) {
        return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function removeFromCart(itemId) {
    setCart(prev => {
      const found = prev.find(p => p.id === itemId);
      if (!found) return prev;
      if (found.qty > 1) {
        return prev.map(p => p.id === itemId ? { ...p, qty: p.qty - 1 } : p);
      }
      return prev.filter(p => p.id !== itemId);
    });
  }

  function clearCart() {
    setCart([]);
  }

  function setQuantity(itemId, qty) {
    setCart(prev => prev.map(p => p.id === itemId ? { ...p, qty } : p));
  }

  const total = cart.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, setQuantity, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
