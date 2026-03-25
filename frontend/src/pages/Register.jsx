import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({
    phone: "", first_name: "", last_name: "", password: "", password2: "",
  });
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");
  const navigate = useNavigate();

  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.password2) {
      setError("Parollar mos kelmadi");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await api.post("/api/auth/register/", {
        phone:      form.phone,
        first_name: form.first_name,
        last_name:  form.last_name,
        password:   form.password,
        password_confirm: form.password2,
      });
      navigate("/login");
    } catch (err) {
      const data = err.response?.data;
      if (data) {
        const msg = Object.values(data).flat().join(" ");
        setError(msg);
      } else {
        setError("Xatolik yuz berdi");
      }
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    ["phone",     "Telefon raqam",    "tel",      "+998 90 123 45 67", true],
    ["first_name","Ism",              "text",     "Sardorbek",         true],
    ["last_name", "Familiya",         "text",     "Ergashev",          true],
    ["password",  "Parol",            "password", "••••••••",          true],
    ["password2", "Parolni tasdiqlang","password","••••••••",          true],
  ];

  return (
    <div style={S.page}>
      <div style={S.card}>

        <div style={S.logo}>
          <div style={S.logoIcon}>⚡</div>
          <div style={S.logoTitle}>Ro'yxatdan o'tish</div>
          <div style={S.logoSub}>BAZAAR STORE</div>
        </div>

        {error && <div style={S.errorBox}>❌ {error}</div>}

        <form onSubmit={submit}>
          {fields.map(([key, label, type, ph, req]) => (
            <div key={key} style={S.field}>
              <label style={S.label}>{label.toUpperCase()}</label>
              <input
                type={type}
                placeholder={ph}
                value={form[key]}
                onChange={f(key)}
                required={req}
                style={S.input}
              />
            </div>
          ))}

          <button type="submit" disabled={loading} style={S.btn}>
            {loading
              ? <><span style={S.spinner} /> Yuklanmoqda...</>
              : "→ Ro'yxatdan o'tish"
            }
          </button>
        </form>

        <div style={S.footer}>
          Allaqachon akkaunt bormi?{" "}
          <Link to="/login" style={{ color: "#f59e0b", textDecoration: "none", fontWeight: 700 }}>
            Kirish
          </Link>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;800&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder { color: #374151; }
      `}</style>
    </div>
  );
}

const S = {
  page: { minHeight: "100vh", background: "#080a0f", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", padding: "20px" },
  card: { background: "#0c0f18", border: "1px solid rgba(245,158,11,0.15)", borderRadius: "20px", padding: "44px 40px", width: "100%", maxWidth: "420px", boxShadow: "0 25px 60px rgba(0,0,0,0.5)" },
  logo: { textAlign: "center", marginBottom: "32px" },
  logoIcon: { width: "52px", height: "52px", margin: "0 auto 14px", background: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))", border: "1px solid rgba(245,158,11,0.25)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" },
  logoTitle: { fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", letterSpacing: "2px", background: "linear-gradient(135deg, #e2e8f0, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "4px" },
  logoSub: { color: "#4b5563", fontSize: "0.72rem", fontFamily: "monospace", letterSpacing: "2px" },
  errorBox: { background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#ef4444", padding: "10px 14px", borderRadius: "8px", fontSize: "0.82rem", fontFamily: "monospace", marginBottom: "16px", textAlign: "center" },
  field: { marginBottom: "16px" },
  label: { display: "block", fontSize: "0.65rem", fontFamily: "monospace", color: "#64748b", letterSpacing: "1px", marginBottom: "6px" },
  input: { width: "100%", padding: "12px 16px", background: "#080a0f", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontSize: "0.92rem", outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" },
  btn: { width: "100%", padding: "13px", marginTop: "8px", background: "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", color: "#0a0a0a", borderRadius: "10px", fontWeight: 800, fontSize: "0.95rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  spinner: { width: "16px", height: "16px", border: "2px solid rgba(10,10,10,0.3)", borderTopColor: "#0a0a0a", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" },
  footer: { textAlign: "center", marginTop: "24px", color: "#4b5563", fontSize: "0.82rem" },
};