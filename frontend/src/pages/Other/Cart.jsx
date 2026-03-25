import api from "../../api";

const fmt = (n) =>
  n ? new Intl.NumberFormat("uz-UZ").format(Number(n)) + " so'm" : "—";

export default function CartDrawer({ open, onClose, cart, onUpdateCart, onCheckout }) {
  if (!open) return null;
  const items = cart?.items || [];

  const updateQty = async (itemId, qty) => {
    try {
      await api.patch("/api/cart/", { item_id: itemId, quantity: qty });
      onUpdateCart();
    } catch (e) { console.error(e); }
  };

  const removeItem = async (itemId) => {
    try {
      await api.delete("/api/cart/", { data: { item_id: itemId } });
      onUpdateCart();
    } catch (e) { console.error(e); }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 900 }}
      />

      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: "420px", maxWidth: "100vw",
        background: "#0c0f18",
        borderLeft: "1px solid rgba(245,158,11,0.15)",
        zIndex: 901,
        display: "flex", flexDirection: "column",
        animation: "slideIn 0.3s ease",
        fontFamily: "'DM Sans', sans-serif",
      }}>

        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.3rem", letterSpacing: "2px", color: "#f59e0b" }}>SAVATCHA</h3>
            <p style={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#4b5563", marginTop: "2px" }}>
              // {cart?.items_count || 0} ta mahsulot
            </p>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: "1.2rem" }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "#4b5563" }}>
              <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🛒</div>
              <p style={{ fontFamily: "monospace", fontSize: "0.82rem" }}>// Savatcha bo'sh</p>
            </div>
          ) : items.map(item => (
            <div key={item.id} style={{ background: "#161b27", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "12px", display: "flex", gap: "12px", alignItems: "center" }}>

              {/* Image */}
              {item.product_image
                ? <img src={item.product_image} alt="" style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px", flexShrink: 0 }} />
                : <div style={{ width: "60px", height: "60px", background: "#0c0f18", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", flexShrink: 0 }}>📦</div>
              }

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: "0.85rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "3px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {item.product_name}
                </p>
                {item.variant && (
                  <p style={{ fontSize: "0.7rem", color: "#64748b", marginBottom: "5px" }}>
                    {[item.variant.size, item.variant.color].filter(Boolean).join(" / ")}
                  </p>
                )}
                <p style={{ fontSize: "0.88rem", fontWeight: 800, color: "#f59e0b" }}>{fmt(item.subtotal)}</p>
              </div>

              {/* Qty controls */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.04)", borderRadius: "8px", padding: "4px 8px" }}>
                  <button onClick={() => updateQty(item.id, item.quantity - 1)} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "1rem", lineHeight: 1, padding: "0 2px" }}>−</button>
                  <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "#e2e8f0", minWidth: "20px", textAlign: "center" }}>{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, item.quantity + 1)} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: "1rem", lineHeight: 1, padding: "0 2px" }}>+</button>
                </div>
                <button onClick={() => removeItem(item.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "0.72rem" }}>
                  O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
              <span style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Jami:</span>
              <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "#f59e0b" }}>{fmt(cart?.total)}</span>
            </div>
            <button
              onClick={onCheckout}
              style={{ width: "100%", padding: "13px", background: "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", color: "#0a0a0a", borderRadius: "10px", fontWeight: 800, fontSize: "0.95rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}
            >
              Buyurtma berish →
            </button>
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;800&display=swap');
        @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </>
  );
}