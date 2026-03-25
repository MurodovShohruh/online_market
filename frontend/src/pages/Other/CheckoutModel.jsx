import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import { ACCESS_TOKEN } from "../../constants";

const fmt = (n) =>
  n ? new Intl.NumberFormat("uz-UZ").format(Number(n)) + " so'm" : "—";

export default function CheckoutModal({ cart, onClose, onSuccess }) {
  const [form, setForm] = useState({
    full_name: "", phone: "", address: "", city: "", note: "",
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const navigate = useNavigate();

  // ← Login tekshirish
  const isLoggedIn = !!localStorage.getItem(ACCESS_TOKEN);

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/api/orders/create/", form);
      onSuccess(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={S.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ ...S.modal, maxWidth: "520px" }}>
        <button style={S.closeBtn} onClick={onClose}>✕</button>

        <div style={{ padding: "32px" }}>
          <p style={S.tag}>// BUYURTMA</p>

          {/* ── Agar login qilinmagan bo'lsa ── */}
          {!isLoggedIn ? (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔐</div>
              <h2 style={{ ...S.title, marginBottom: "12px" }}>LOGIN KERAK</h2>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "28px" }}>
                Buyurtma berish uchun avval ro'yxatdan o'ting yoki tizimga kiring.
              </p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
                <button
                  onClick={() => { onClose(); navigate("/login"); }}
                  style={{ padding: "11px 28px", background: "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", color: "#0a0a0a", borderRadius: "10px", fontWeight: 800, fontSize: "0.9rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}
                >
                  → Kirish
                </button>
                <button
                  onClick={() => { onClose(); navigate("/register"); }}
                  style={{ padding: "11px 28px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", borderRadius: "10px", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Ro'yxatdan o'tish
                </button>
              </div>
            </div>
          ) : (
            /* ── Login qilingan bo'lsa — forma ── */
            <>
              <h2 style={S.title}>MA'LUMOTLARNI KIRITING</h2>

              {error && <div style={S.errorBox}>❌ {error}</div>}

              <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  ["full_name", "Ism familiya", "text", "Sardorbek Ergashev",         true],
                  ["phone",     "Telefon",       "tel",  "+998 90 123 45 67",          true],
                  ["address",   "Manzil",        "text", "Toshkent, Chilonzor, 5-uy", true],
                  ["city",      "Shahar",        "text", "Toshkent",                  false],
                ].map(([key, label, type, ph, req]) => (
                  <div key={key}>
                    <label style={S.label}>{label}</label>
                    <input type={type} placeholder={ph} value={form[key]} onChange={f(key)} required={req} style={S.input} />
                  </div>
                ))}

                <div>
                  <label style={S.label}>Izoh (ixtiyoriy)</label>
                  <textarea placeholder="Qo'shimcha..." value={form.note} onChange={f("note")} rows={3} style={{ ...S.input, resize: "vertical" }} />
                </div>

                <div style={S.summaryBox}>
                  <p style={S.tag}>// JAMI</p>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
                    <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>{cart?.items_count || 0} ta mahsulot</span>
                    <span style={{ fontWeight: 800, color: "#f59e0b", fontSize: "1rem" }}>{fmt(cart?.total)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{ padding: "13px", background: loading ? "rgba(245,158,11,0.5)" : "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", color: "#0a0a0a", borderRadius: "10px", fontWeight: 800, fontSize: "0.95rem", cursor: loading ? "not-allowed" : "pointer", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {loading ? "Yuborilmoqda..." : "✓ Buyurtmani tasdiqlash"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;800&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        input::placeholder, textarea::placeholder { color: #2d3748; }
      `}</style>
    </div>
  );
}

const S = {
  backdrop: { position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "16px", animation: "fadeUp 0.2s ease", fontFamily: "'DM Sans', sans-serif" },
  modal: { background: "#0c0f18", border: "1px solid rgba(245,158,11,0.18)", borderRadius: "20px", width: "100%", maxHeight: "92vh", overflow: "auto", position: "relative", boxShadow: "0 40px 80px rgba(0,0,0,0.75)" },
  closeBtn: { position: "absolute", top: "14px", right: "14px", zIndex: 10, width: "32px", height: "32px", borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", cursor: "pointer", fontSize: "0.88rem", display: "flex", alignItems: "center", justifyContent: "center" },
  tag: { fontFamily: "monospace", fontSize: "0.7rem", color: "#f59e0b", marginBottom: "6px", letterSpacing: "1px" },
  title: { fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.6rem", letterSpacing: "2px", marginBottom: "24px", color: "#e2e8f0" },
  label: { display: "block", fontSize: "0.68rem", color: "#64748b", fontFamily: "monospace", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "6px" },
  input: { width: "100%", padding: "10px 14px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", color: "#e2e8f0", fontSize: "0.9rem", outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" },
  summaryBox: { background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", padding: "14px" },
  errorBox: { background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", padding: "10px 14px", borderRadius: "8px", fontSize: "0.82rem", marginBottom: "16px", fontFamily: "monospace" },
};