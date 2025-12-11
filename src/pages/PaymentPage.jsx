import React, { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useNavigate } from "react-router-dom";

export default function PaymentPage() {
  const { cart, total, clearCart } = useCart();
  const [method, setMethod] = useState("cash");
  const navigate = useNavigate();

  const address = JSON.parse(sessionStorage.getItem("orderAddress") || "{}");

  function handlePay() {
    if (!address.name || !address.phone || !address.address) {
      alert("Address missing. Please fill delivery details first.");
      navigate("/address");
      return;
    }

    // For demo: simulate payment success
    // In real site integrate Razorpay/Stripe here.
    // Build order message for WhatsApp
    const lines = [
      `Hi Martina's Kitchen 👋`,
      `New order from ${address.name}`,
      `Phone: ${address.phone}`,
      `Address: ${address.address}`,
      ``,
      `Order:`
    ];
    cart.forEach((it, idx) => {
      lines.push(`${idx + 1}. ${it.name} x${it.qty} — ₹${it.price * it.qty}`);
    });
    lines.push("");
    lines.push(`Total: ₹${total}`);
    lines.push(`Payment method: ${method === "cash" ? "Cash on delivery" : "Online"}`);

    const whatsappNumber = "919551327837";
    const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;

    // Clear cart and go to success
    clearCart();
    // Save order summary for success page
    sessionStorage.setItem("lastOrder", JSON.stringify({ lines, waLink }));
    // redirect to order success
    navigate("/success");
    // Optionally open WhatsApp in new tab
    window.open(waLink, "_blank");
  }

  if (cart.length === 0) {
    return <section><h2>Payment</h2><p style={{ color: "var(--muted)" }}>No items in cart.</p></section>;
  }

  return (
    <section>
      <h2>Payment</h2>
      <div style={{ maxWidth: 600 }}>
        <div style={{ marginBottom: 12 }}>
          <label><input type="radio" name="pay" value="cash" checked={method === "cash"} onChange={() => setMethod("cash")} /> Cash on delivery</label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label><input type="radio" name="pay" value="online" checked={method === "online"} onChange={() => setMethod("online")} /> Pay online (demo)</label>
        </div>

        <div style={{ marginTop: 10 }}>
          <div style={{ fontWeight: 800 }}>Order Total: ₹{total}</div>
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <button onClick={handlePay} className="btn" style={{ background: "var(--accent)", color: "white" }}>Confirm & Place Order</button>
          <button onClick={() => navigate("/address")} className="btn" style={{ background: "#ffddd6" }}>Back</button>
        </div>
      </div>
    </section>
  );
}
