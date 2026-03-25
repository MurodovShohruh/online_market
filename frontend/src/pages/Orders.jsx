// src/pages/Orders.jsx
import { useState, useEffect } from "react";
import api from "../api";

const fmt = (n) =>
  n ? new Intl.NumberFormat("uz-UZ").format(Number(n)) + " so'm" : "—";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/orders/list/")
      .then(res => setOrders(Array.isArray(res.data) ? res.data : res.data.results ?? []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statusColor = {
    new:        "#f59e0b",
    processing: "#818cf8",
    shipped:    "#38bdf8",
    completed:  "#34d399",
    canceled:   "#ef4444",
  };

  const statusLabel = {
    new:        "Yangi",
    processing: "Jarayonda",
    shipped:    "Yuborildi",
    completed:  "Yakunlandi",
    canceled:   "Bekor qilindi",
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#080a0f", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: "36px", height: "36px", border: "3px solid rgba(245,158,11,0.2)", borderTopColor: "#f59e0b", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#080a0f", color: "#e2e8f0", fontFamily: "'DM Sans', sans-serif", padding: "40px 24px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        <p style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "#f59e0b", marginBottom: "8px", letterSpacing: "1px" }}>// BUYURTMALAR</p>
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", letterSpacing: "3px", marginBottom: "32px", color: "#e2e8f0" }}>MENING BUYURTMALARIM</h1>

        {orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}>📦</div>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", color: "#f59e0b", marginBottom: "8px" }}>BUYURTMA YO'Q</h3>
            <p style={{ fontFamily: "monospace", fontSize: "0.8rem", color: "#4b5563" }}>// Hali buyurtma bermagansiz</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {orders.map(order => (
              <div key={order.id} style={{ background: "#0c0f18", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "14px", padding: "20px 24px" }}>

                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <div>
                    <p style={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#4b5563" }}>// #{order.id}</p>
                    <p style={{ fontSize: "0.82rem", color: "#64748b", marginTop: "2px" }}>{order.created_at?.slice(0, 10)}</p>
                  </div>
                  <span style={{ padding: "4px 12px", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 700, fontFamily: "monospace", background: `${statusColor[order.status]}20`, color: statusColor[order.status], border: `1px solid ${statusColor[order.status]}40` }}>
                    {statusLabel[order.status] || order.status}
                  </span>
                </div>

                {/* Items */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" }}>
                  {order.items?.map(item => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: "rgba(255,255,255,0.02)", borderRadius: "8px" }}>
                      <div>
                        <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "#e2e8f0" }}>{item.product_name}</p>
                        {item.variant && (
                          <p style={{ fontSize: "0.72rem", color: "#64748b", marginTop: "2px" }}>
                            {[item.variant.size, item.variant.color].filter(Boolean).join(" / ")} · {item.quantity} dona
                          </p>
                        )}
                      </div>
                      <p style={{ fontSize: "0.88rem", fontWeight: 700, color: "#f59e0b" }}>{fmt(item.subtotal)}</p>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <p style={{ fontSize: "0.8rem", color: "#64748b" }}>{order.full_name} · {order.phone}</p>
                  <p style={{ fontWeight: 800, fontSize: "1rem", color: "#f59e0b" }}>{fmt(order.total)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}