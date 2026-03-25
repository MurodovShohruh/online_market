import { useState, useEffect, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

// Other components
import CartDrawer     from "./Other/Cart";
import CheckoutModal  from "./Other/CheckoutModel";
import SuccessModal   from "./Other/SuccessModel";

// Product components
import ProductCard    from "./Products/ProductCards";
import ProductModal   from "./Products/ProductModel";
import Logout from "./Logout"

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function Skeleton() {
  return (
    <div style={S.card}>
      <div style={{ height: "220px", background: "#161b27", animation: "pulse 1.5s ease-in-out infinite" }} />
      <div style={{ padding: "18px" }}>
        {[70, 100, 55, 40, 100].map((w, i) => (
          <div key={i} style={{
            height: i === 4 ? "36px" : "12px",
            width: `${w}%`,
            background: "#1a2235", borderRadius: "6px",
            marginBottom: "10px",
            animation: "pulse 1.5s ease-in-out infinite",
            animationDelay: `${i * 0.1}s`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function MarketHome() {
  const [products,     setProducts]     = useState([]);
  const [categories,   setCategories]   = useState([]);
  const [cart,         setCart]         = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [activecat,    setActiveCat]    = useState("all");
  const [searchInput,  setSearchInput]  = useState("");
  const [search,       setSearch]       = useState("");
  const [gender,       setGender]       = useState("all");
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [cartOpen,     setCartOpen]     = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [successOrder, setSuccessOrder] = useState(null);
  const [toast,        setToast]        = useState(null);
  const navigate = useNavigate();

  // ── Fetch categories
  useEffect(() => {
    api.get("/api/categories/")
      .then(res => setCategories(Array.isArray(res.data) ? res.data : res.data.results ?? []))
      .catch(console.error);
  }, []);

  // ── Fetch cart
  const fetchCart = useCallback(() => {
    api.get("/api/cart/")
      .then(res => setCart(res.data))
      .catch(console.error);
  }, []);
  useEffect(() => { fetchCart(); }, [fetchCart]);

  // ── Fetch products
  const fetchProducts = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activecat !== "all") params.set("category__slug", activecat);
    if (search)              params.set("search", search);
    if (gender !== "all")    params.set("gender", gender);

    api.get(`/api/products/?${params.toString()}`)
      .then(res => {
        const data = res.data;
        setProducts(Array.isArray(data) ? data : data.results ?? []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activecat, search, gender]);
  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  // ── Search debounce
  useEffect(() => {
    const t = setTimeout(() => setSearch(searchInput), 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  // ── Helpers
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const handleAddToCart = async (variantId) => {
    try {
      const res = await api.post("/api/cart/", { variant_id: variantId, quantity: 1 });
      setCart(res.data);
      showToast("✅ Savatchaga qo'shildi!");
      setCartOpen(true);
    } catch (err) {
      showToast("❌ " + (err.response?.data?.error || "Xatolik yuz berdi"));
    }
  };

  const handleOrderSuccess = (order) => {
    setCheckoutOpen(false);
    setCartOpen(false);
    setCart(null);
    setSuccessOrder(order);
  };

  const cartCount = cart?.items_count || 0;

  const GENDERS = [
    { value: "all",    label: "Hammasi" },
    { value: "men",    label: "👔 Erkaklar" },
    { value: "women",  label: "👗 Ayollar" },
    { value: "unisex", label: "🔄 Unisex" },
    { value: "kids",   label: "🧒 Bolalar" },
  ];

  return (
    <div style={S.root}>

      {/* ── Toast ── */}
      {toast && (
        <div style={S.toast}>{toast}</div>
      )}

      {/* ── Navbar ── */}
      <nav style={S.nav}>
        <div style={S.navInner}>
          <div style={S.logo}>⚡ BAZAAR<span style={S.logoSub}>STORE</span></div>

          <div style={S.searchWrap}>
            <span style={S.searchIcon}>🔍</span>
            <input
              style={S.searchInput}
              placeholder="Mahsulot qidiring..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            {searchInput && (
              <button
                onClick={() => { setSearchInput(""); setSearch(""); }}
                style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: "1rem" }}
              >✕</button>
            )}
          </div>

          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
              <button onClick={() => setCartOpen(true)} style={S.cartBtn}>
                  🛒 Savatcha
                  {cartCount > 0 && <span style={S.cartBadge}>{cartCount}</span>}
              </button>

              <Link
                  to="/logout"
                  style={{ padding: "9px 16px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171", borderRadius: "8px", fontSize: "0.82rem", fontWeight: 600, textDecoration: "none", fontFamily: "'DM Sans', sans-serif" }}
              >
                  Chiqish
              </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={S.hero}>
        <div style={S.heroBg} />
        <div style={S.heroContent}>
          <p style={S.heroTag}>// premium kiyim-kechak do'koni</p>
          <h1 style={S.heroTitle}>
            <span style={S.heroLine1}>FASHION</span>
            <span style={S.heroLine2}>BOZOR</span>
          </h1>
          <p style={S.heroDesc}>
            Eng yangi kolleksiyalar, rasmiy brendlar, tez yetkazib berish.
            Erkaklar, ayollar va bolalar uchun minglab mahsulotlar.
          </p>
          <div style={S.heroStats}>
            {[
              [`${products.length || "1000"}+`, "Mahsulot"],
              [`${categories.length || "20"}+`,  "Kategoriya"],
              ["24/7",                           "Qo'llab-quvvatlash"],
            ].map(([n, l]) => (
              <div key={l} style={S.heroStat}>
                <span style={S.heroStatNum}>{n}</span>
                <span style={S.heroStatLbl}>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Filters ── */}
      <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "28px 24px 0" }}>

        {/* Categories */}
        <div style={{ marginBottom: "14px" }}>
          <p style={S.filterLabel}>// KATEGORIYALAR</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {[{ slug: "all", name: "Barchasi" }, ...categories].map((cat) => {
              const isActive = activecat === (cat.slug || "all");
              return (
                <button
                  key={cat.id || "all"}
                  onClick={() => setActiveCat(cat.slug || "all")}
                  style={{
                    ...S.catBtn,
                    background: isActive ? "linear-gradient(135deg, #f59e0b, #d97706)" : "rgba(255,255,255,0.04)",
                    color:      isActive ? "#0a0a0a" : "#94a3b8",
                    border:     isActive ? "1px solid #f59e0b" : "1px solid rgba(255,255,255,0.08)",
                    fontWeight: isActive ? 700 : 500,
                  }}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gender */}
        <div>
          <p style={S.filterLabel}>// JINS</p>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {GENDERS.map((g) => {
              const isActive = gender === g.value;
              return (
                <button
                  key={g.value}
                  onClick={() => setGender(g.value)}
                  style={{
                    ...S.catBtn,
                    background: isActive ? "rgba(99,102,241,0.18)" : "rgba(255,255,255,0.03)",
                    color:      isActive ? "#818cf8" : "#64748b",
                    border:     isActive ? "1px solid #818cf8" : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section style={S.productsSection}>
        <div style={S.sectionHeader}>
          <div>
            <p style={S.sectionTag}>// mahsulotlar</p>
            <h2 style={S.sectionTitle}>
              {activecat === "all"
                ? "Barcha mahsulotlar"
                : categories.find(c => c.slug === activecat)?.name || activecat}
            </h2>
          </div>
          <span style={S.productCount}>
            {loading ? "yuklanmoqda..." : `${products.length} ta topildi`}
          </span>
        </div>

        {loading ? (
          <div style={S.grid}>
            {Array.from({ length: 8 }, (_, i) => <Skeleton key={i} />)}
          </div>
        ) : products.length === 0 ? (
          <div style={S.empty}>
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}>🔍</div>
            <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.8rem", letterSpacing: "2px", color: "#f59e0b", marginBottom: "8px" }}>
              MAHSULOT TOPILMADI
            </h3>
            <p style={{ fontFamily: "monospace", fontSize: "0.8rem", color: "#4b5563" }}>
              // Boshqa kategoriya yoki so'z bilan qidiring
            </p>
          </div>
        ) : (
          <div style={S.grid}>
            {products.map((p, i) => (
              <div key={p.id} style={{ animation: `fadeUp 0.5s ease ${Math.min(i, 7) * 0.07}s both` }}>
                <ProductCard product={p} onOpen={setSelectedSlug} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "28px 24px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
          <div style={S.logo}>⚡ BAZAAR<span style={S.logoSub}>STORE</span></div>
          <p style={{ color: "#374151", fontSize: "0.78rem" }}>© 2026 BazaarStore. Barcha huquqlar himoyalangan.</p>
          <div style={{ display: "flex", gap: "16px" }}>
            {["Telegram", "Instagram", "YouTube"].map(s => (
              <a key={s} href="#" style={{ color: "#64748b", fontSize: "0.8rem", textDecoration: "none" }}>{s}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* ── Modals & Drawers ── */}
      {selectedSlug && (
        <ProductModal
          slug={selectedSlug}
          onClose={() => setSelectedSlug(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateCart={fetchCart}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />

      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          onClose={() => setCheckoutOpen(false)}
          onSuccess={handleOrderSuccess}
        />
      )}

      {successOrder && (
        <SuccessModal
          order={successOrder}
          onClose={() => { setSuccessOrder(null); fetchCart(); }}
        />
      )}

      {/* ── Global CSS ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeUp  { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse   { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        @keyframes spin    { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #080a0f; }
        ::-webkit-scrollbar-thumb { background: #f59e0b; border-radius: 3px; }
        input::placeholder, textarea::placeholder { color: #2d3748; }
        button:focus { outline: none; }
      `}</style>
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const S = {
  root: { minHeight: "100vh", background: "#080a0f", color: "#e2e8f0", fontFamily: "'DM Sans', sans-serif" },

  // Toast
  toast: { position: "fixed", top: "80px", right: "20px", zIndex: 9999, background: "#0c0f18", border: "1px solid rgba(245,158,11,0.4)", borderRadius: "10px", padding: "12px 20px", color: "#e2e8f0", fontSize: "0.88rem", fontWeight: 600, boxShadow: "0 8px 30px rgba(0,0,0,0.4)", animation: "fadeUp 0.3s ease" },

  // Navbar
  nav: { position: "sticky", top: 0, zIndex: 100, background: "rgba(8,10,15,0.94)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(245,158,11,0.1)" },
  navInner: { maxWidth: "1400px", margin: "0 auto", padding: "0 24px", height: "68px", display: "flex", alignItems: "center", gap: "24px" },
  logo: { fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", letterSpacing: "3px", color: "#f59e0b", display: "flex", alignItems: "center", gap: "8px", flexShrink: 0, cursor: "pointer" },
  logoSub: { fontSize: "0.52rem", color: "#4b5563", letterSpacing: "2px", fontFamily: "'DM Sans', sans-serif", marginTop: "7px" },
  searchWrap: { flex: 1, position: "relative", maxWidth: "500px" },
  searchIcon: { position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "0.88rem" },
  searchInput: { width: "100%", padding: "10px 40px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#e2e8f0", fontSize: "0.88rem", outline: "none", fontFamily: "'DM Sans', sans-serif" },
  cartBtn: { position: "relative", background: "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", color: "#0a0a0a", padding: "9px 20px", borderRadius: "8px", cursor: "pointer", fontSize: "0.84rem", fontWeight: 700, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: "6px" },
  cartBadge: { position: "absolute", top: "-6px", right: "-6px", background: "#ef4444", color: "white", width: "18px", height: "18px", borderRadius: "50%", fontSize: "0.65rem", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 },

  // Hero
  hero: { position: "relative", overflow: "hidden", minHeight: "420px", display: "flex", alignItems: "center", padding: "70px 24px", maxWidth: "1400px", margin: "0 auto" },
  heroBg: { position: "absolute", inset: 0, background: "radial-gradient(ellipse at 55% 50%, rgba(245,158,11,0.07) 0%, transparent 65%)", pointerEvents: "none" },
  heroContent: { position: "relative", zIndex: 1, maxWidth: "560px" },
  heroTag: { fontFamily: "monospace", fontSize: "0.75rem", color: "#f59e0b", letterSpacing: "1px", marginBottom: "14px" },
  heroTitle: { fontFamily: "'Bebas Neue', sans-serif", lineHeight: 0.9, marginBottom: "18px" },
  heroLine1: { display: "block", fontSize: "clamp(52px, 8vw, 96px)", color: "transparent", WebkitTextStroke: "2px rgba(245,158,11,0.65)", letterSpacing: "6px" },
  heroLine2: { display: "block", fontSize: "clamp(52px, 8vw, 96px)", background: "linear-gradient(135deg, #f59e0b 0%, #fde68a 50%, #d97706 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "6px" },
  heroDesc: { color: "#94a3b8", fontSize: "0.96rem", lineHeight: 1.8, maxWidth: "440px", marginBottom: "30px" },
  heroStats: { display: "flex", gap: "28px" },
  heroStat: { display: "flex", flexDirection: "column", gap: "3px" },
  heroStatNum: { fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.7rem", color: "#f59e0b", lineHeight: 1 },
  heroStatLbl: { fontSize: "0.66rem", color: "#4b5563", textTransform: "uppercase", letterSpacing: "0.5px" },

  // Filters
  filterLabel: { fontFamily: "monospace", fontSize: "0.65rem", color: "#4b5563", marginBottom: "10px", letterSpacing: "1px" },
  catBtn: { padding: "7px 15px", borderRadius: "999px", cursor: "pointer", fontSize: "0.78rem", fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s", whiteSpace: "nowrap" },

  // Products
  productsSection: { padding: "28px 24px 80px", maxWidth: "1400px", margin: "0 auto" },
  sectionHeader: { display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "24px" },
  sectionTag: { fontFamily: "monospace", fontSize: "0.7rem", color: "#f59e0b", marginBottom: "5px" },
  sectionTitle: { fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.7rem", letterSpacing: "2px", color: "#e2e8f0" },
  productCount: { fontFamily: "monospace", fontSize: "0.72rem", color: "#4b5563" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(265px, 1fr))", gap: "20px" },
  empty: { textAlign: "center", padding: "80px 20px" },

  // Skeleton card shape
  card: { background: "#0c0f18", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "16px", overflow: "hidden" },
};