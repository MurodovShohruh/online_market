import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import { ACCESS_TOKEN, REFRESH_TOKEN, USER_DATA } from "../constants";

export default function Login() {
  const [phone,    setPhone]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/api/auth/login/", { phone, password });
      localStorage.setItem(ACCESS_TOKEN,  res.data.tokens.access);
      localStorage.setItem(REFRESH_TOKEN, res.data.tokens.refresh);
      localStorage.setItem(USER_DATA,     JSON.stringify(res.data.user));
      navigate("/");
    } catch (err) {
      const data = err.response?.data;
      setError(data?.error || "Telefon yoki parol noto'g'ri");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={S.page}>
      <div style={S.card}>

        <div style={S.logo}>
          <div style={S.logoIcon}>⚡</div>
          <div style={S.logoTitle}>Kirish</div>
          <div style={S.logoSub}>BAZAAR STORE</div>
        </div>

        {error && <div style={S.errorBox}>❌ {error}</div>}

        <form onSubmit={handleSubmit}>

          {/* Phone */}
          <div style={S.field}>
            <label style={S.label}>TELEFON RAQAM</label>
            <input
              type="tel"
              placeholder="+998 90 123 45 67"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              autoFocus
              style={S.input}
            />
          </div>

          {/* Password */}
          <div style={S.field}>
            <label style={S.label}>PAROL</label>
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ ...S.input, paddingRight: "44px" }}
              />
              <button
                type="button"
                onClick={() => setShowPass(v => !v)}
                tabIndex={-1}
                style={S.eyeBtn}
              >
                {showPass ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} style={S.btn}>
            {loading
              ? <><span style={S.spinner} /> Yuklanmoqda...</>
              : "→ Kirish"
            }
          </button>
        </form>

        <div style={S.footer}>
          Akkaunt yo'qmi?{" "}
          <Link to="/register" style={{ color: "#f59e0b", textDecoration: "none", fontWeight: 700 }}>
            Ro'yxatdan o'tish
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
  card: { background: "#0c0f18", border: "1px solid rgba(245,158,11,0.15)", borderRadius: "20px", padding: "44px 40px", width: "100%", maxWidth: "420px", boxShadow: "0 25px 60px rgba(0,0,0,0.5)", position: "relative" },
  logo: { textAlign: "center", marginBottom: "32px" },
  logoIcon: { width: "52px", height: "52px", margin: "0 auto 14px", background: "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))", border: "1px solid rgba(245,158,11,0.25)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" },
  logoTitle: { fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", letterSpacing: "2px", background: "linear-gradient(135deg, #e2e8f0, #94a3b8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "4px" },
  logoSub: { color: "#4b5563", fontSize: "0.72rem", fontFamily: "monospace", letterSpacing: "2px" },
  errorBox: { background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#ef4444", padding: "10px 14px", borderRadius: "8px", fontSize: "0.82rem", fontFamily: "monospace", marginBottom: "16px", textAlign: "center" },
  field: { marginBottom: "16px" },
  label: { display: "block", fontSize: "0.65rem", fontFamily: "monospace", color: "#64748b", letterSpacing: "1px", marginBottom: "6px" },
  input: { width: "100%", padding: "12px 16px", background: "#080a0f", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontSize: "0.92rem", outline: "none", fontFamily: "'DM Sans', sans-serif", boxSizing: "border-box" },
  eyeBtn: { position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#374151", cursor: "pointer", display: "flex", alignItems: "center", padding: "4px", borderRadius: "6px" },
  btn: { width: "100%", padding: "13px", marginTop: "8px", background: "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", color: "#0a0a0a", borderRadius: "10px", fontWeight: 800, fontSize: "0.95rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" },
  spinner: { width: "16px", height: "16px", border: "2px solid rgba(10,10,10,0.3)", borderTopColor: "#0a0a0a", borderRadius: "50%", animation: "spin 0.7s linear infinite", display: "inline-block" },
  footer: { textAlign: "center", marginTop: "24px", color: "#4b5563", fontSize: "0.82rem" },
};