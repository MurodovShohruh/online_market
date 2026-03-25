const fmt = (n) =>
  n ? new Intl.NumberFormat("uz-UZ").format(Number(n)) + " so'm" : "—";

export default function SuccessModal({ order, onClose }) {
  return (
    <div style={S.backdrop}>
      <div style={S.modal}>
        <div style={{ padding: "48px 32px", textAlign: "center" }}>

          {/* Icon */}
          <div style={S.icon}>✓</div>

          <h2 style={S.title}>BUYURTMA QABUL QILINDI!</h2>

          <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "6px" }}>
            Buyurtma #{order.id} muvaffaqiyatli joylashtirildi.
          </p>

          <p style={{ fontFamily: "monospace", fontSize: "0.82rem", color: "#f59e0b", marginBottom: "28px" }}>
            Jami: {fmt(order.total)}
          </p>

          <p style={{ color: "#64748b", fontSize: "0.82rem", marginBottom: "28px" }}>
            Tez orada siz bilan bog'lanamiz. Rahmat! 🙏
          </p>

          <button onClick={onClose} style={S.btn}>
            Davom etish →
          </button>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;800&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes popIn { from { transform: scale(0); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
}

const S = {
  backdrop: {
    position: "fixed", inset: 0, zIndex: 1100,
    background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "16px", animation: "fadeUp 0.2s ease",
    fontFamily: "'DM Sans', sans-serif",
  },
  modal: {
    background: "#0c0f18",
    border: "1px solid rgba(52,211,153,0.2)",
    borderRadius: "20px", width: "100%", maxWidth: "420px",
    boxShadow: "0 40px 80px rgba(0,0,0,0.75)",
  },
  icon: {
    width: "72px", height: "72px", borderRadius: "50%",
    background: "rgba(52,211,153,0.1)",
    border: "2px solid rgba(52,211,153,0.4)",
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 20px", fontSize: "2rem", color: "#34d399",
    animation: "popIn 0.4s cubic-bezier(0.34,1.4,0.64,1)",
  },
  title: {
    fontFamily: "'Bebas Neue', sans-serif",
    fontSize: "1.8rem", letterSpacing: "2px",
    color: "#34d399", marginBottom: "12px",
  },
  btn: {
    padding: "12px 36px",
    background: "linear-gradient(135deg, #f59e0b, #d97706)",
    border: "none", color: "#0a0a0a", borderRadius: "10px",
    fontWeight: 800, fontSize: "0.92rem", cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.2s",
  },
};