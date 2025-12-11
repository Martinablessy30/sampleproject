import React from "react";

export default function SuccessPage() {
  const last = JSON.parse(sessionStorage.getItem("lastOrder") || "null");

  return (
    <section>
      <h2>Order Placed 🎉</h2>
      <p>Thank you — your order has been sent to Martina's Kitchen.</p>

      {last && (
        <div style={{ marginTop: 12, background: "var(--card)", padding: 12, borderRadius: 10 }}>
          <div style={{ fontWeight: 800 }}>Order summary</div>
          <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>{last.lines.join("\n")}</pre>
          <div style={{ marginTop: 8 }}>
            <a href={last.waLink} target="_blank" rel="noreferrer" className="btn" style={{ background: "#25D366", color: "white" }}>Open WhatsApp (Order)</a>
          </div>
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        <a href="/" className="btn" style={{ border: "2px solid var(--peach)", color: "#6b2b12" }}>Back to Home</a>
      </div>
    </section>
  );
}
