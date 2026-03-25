import { useState, useEffect } from "react";
import api from "../../api";

const fmt = (n) =>
  n ? new Intl.NumberFormat("uz-UZ").format(Number(n)) + " so'm" : "—";

function Stars({ rating = 0 }) {
  const r = Math.round(Number(rating));
  return (
    <span style={{ color: "#f59e0b", fontSize: "0.75rem", letterSpacing: "1px" }}>
      {"★".repeat(r)}{"☆".repeat(5 - r)}
    </span>
  );
}

export default function ProductModal({ slug, onClose, onAddToCart }) {
  const [product,       setProduct]       = useState(null);
  const [activeImg,     setActiveImg]     = useState(0);
  const [activeVariant, setActiveVariant] = useState(null);
  const [loading,       setLoading]       = useState(true);
  const [added,         setAdded]         = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);

    api.get(`/api/products/${slug}/`)
      .then(res => {
        setProduct(res.data);
        const first = res.data.variants?.find(v => v.stock > 0) || res.data.variants?.[0];
        setActiveVariant(first || null);
      })
      .catch(console.error)
      .finally(() => setLoading(false));

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [slug, onClose]);

  const handleAdd = () => {
    if (!activeVariant) return;
    onAddToCart(activeVariant.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading || !product) return (
    <div style={S.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{ ...S.modal, display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
        <div style={S.spinner} />
      </div>
    </div>
  );

  const images   = product.images   || [];
  const variants = product.variants || [];
  const reviews  = product.reviews  || [];
  const price    = activeVariant?.price ?? product.actual_price ?? product.base_price;
  const sizes    = [...new Set(variants.filter(v => v.size).map(v => v.size))];
  const colors   = [...new Set(variants.filter(v => v.color).map(v => v.color))];

  const genderLabel = { men: "Erkaklar", women: "Ayollar", kids: "Bolalar", unisex: "Unisex" };

  return (
    <div style={S.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modal}>
        <button style={S.closeBtn} onClick={onClose}>✕</button>

        <div style={S.grid}>

          {/* ── Left: Images ── */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={S.imgWrap}>
              {images[activeImg]
                ? <img src={images[activeImg].image} alt={product.name} style={S.mainImg} />
                : <div style={{ ...S.mainImg, background: "#161b27", display: "flex", alignItems: "center", justifyContent: "center", color: "#2d3748", fontSize: "4rem" }}>📦</div>
              }
              {!product.in_stock && <div style={S.outOverlay}>Mavjud emas</div>}
            </div>

            {images.length > 1 && (
              <div style={{ display: "flex", gap: "6px", padding: "10px 12px", background: "#0a0d14", borderRadius: "0 0 0 20px", flexWrap: "wrap" }}>
                {images.map((img, i) => (
                  <div
                    key={img.id}
                    onClick={() => setActiveImg(i)}
                    style={{ width: "52px", height: "52px", borderRadius: "8px", overflow: "hidden", cursor: "pointer", border: i === activeImg ? "2px solid #f59e0b" : "2px solid transparent" }}
                  >
                    <img src={img.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Info ── */}
          <div style={S.info}>
            <p style={S.cat}>{product.category?.name}</p>
            {product.brand && <p style={S.brand}>{product.brand}</p>}
            <h2 style={S.name}>{product.name}</h2>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <Stars rating={product.average_rating} />
              <span style={S.reviews}>{product.average_rating} ({product.reviews_count} sharh)</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: "18px" }}>
              <div style={S.price}>{fmt(price)}</div>
              {activeVariant?.stock > 0 && (
                <p style={{ fontSize: "0.7rem", color: "#34d399", marginTop: "3px" }}>
                  ✅ {activeVariant.stock} dona mavjud
                </p>
              )}
            </div>

            {/* Sizes */}
            {sizes.length > 0 && (
              <div style={{ marginBottom: "12px" }}>
                <p style={S.variantLabel}>O'lcham</p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {sizes.map(size => {
                    const v = variants.find(x => x.size === size);
                    const a = activeVariant?.size === size;
                    return (
                      <button key={size} onClick={() => v && setActiveVariant(v)} style={{ ...S.variantBtn, background: a ? "#f59e0b" : "rgba(255,255,255,0.05)", color: a ? "#0a0a0a" : "#e2e8f0", border: a ? "1px solid #f59e0b" : "1px solid rgba(255,255,255,0.1)", opacity: v?.stock === 0 ? 0.4 : 1 }}>
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Colors */}
            {colors.length > 0 && (
              <div style={{ marginBottom: "12px" }}>
                <p style={S.variantLabel}>Rang</p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {colors.map(color => {
                    const v = variants.find(x => x.color === color);
                    const a = activeVariant?.color === color;
                    return (
                      <button key={color} onClick={() => v && setActiveVariant(v)} style={{ ...S.variantBtn, background: a ? "#f59e0b" : "rgba(255,255,255,0.05)", color: a ? "#0a0a0a" : "#e2e8f0", border: a ? "1px solid #f59e0b" : "1px solid rgba(255,255,255,0.1)" }}>
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Specs */}
            <div style={S.specsBlock}>
              <h4 style={S.specsTitle}>// Ma'lumotlar</h4>
              {[
                ["Holati",          product.in_stock ? "✅ Mavjud" : "❌ Mavjud emas"],
                ["Jins",            genderLabel[product.gender] || product.gender],
                ["SKU",             activeVariant?.sku || "—"],
                ["Kafolat",         "12 oy"],
                ["Yetkazib berish", "1–3 ish kuni"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span style={{ fontSize: "0.78rem", color: "#64748b" }}>{k}</span>
                  <span style={{ fontSize: "0.8rem", color: "#e2e8f0", fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>

            {product.description && (
              <p style={{ fontSize: "0.85rem", color: "#94a3b8", lineHeight: 1.7, marginBottom: "18px" }}>
                {product.description}
              </p>
            )}

            {/* Actions */}
            <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
              <button
                onClick={handleAdd}
                disabled={!product.in_stock || !activeVariant}
                style={{
                  flex: 1, padding: "13px",
                  background: added
                    ? "linear-gradient(135deg, #34d399, #10b981)"
                    : "linear-gradient(135deg, #f59e0b, #d97706)",
                  border: "none", color: "#0a0a0a", borderRadius: "10px",
                  fontWeight: 800, fontSize: "0.9rem",
                  cursor: product.in_stock ? "pointer" : "not-allowed",
                  fontFamily: "'DM Sans', sans-serif",
                  opacity: product.in_stock ? 1 : 0.4,
                  transition: "all 0.3s",
                }}
              >
                {added ? "✓ Qo'shildi!" : "🛒 Savatchaga qo'shish"}
              </button>
              <button style={{ padding: "13px 16px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", borderRadius: "10px", cursor: "pointer", fontSize: "1.1rem" }}>
                ♡
              </button>
            </div>

            {/* Reviews */}
            {reviews.length > 0 && (
              <div style={{ marginTop: "20px", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px" }}>
                <h4 style={{ ...S.specsTitle, marginBottom: "10px" }}>// Sharhlar ({reviews.length})</h4>
                {reviews.slice(0, 3).map(r => (
                  <div key={r.id} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "10px 12px", marginBottom: "8px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                      <span style={{ fontSize: "0.8rem", color: "#e2e8f0", fontWeight: 600 }}>{r.user_name || "Anonim"}</span>
                      <Stars rating={r.rating} />
                    </div>
                    {r.comment && <p style={{ fontSize: "0.76rem", color: "#94a3b8", lineHeight: 1.5 }}>{r.comment}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;600;700;800&display=swap');
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

const S = {
  backdrop: {
    position: "fixed", inset: 0, zIndex: 1000,
    background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "16px", animation: "fadeUp 0.2s ease",
    fontFamily: "'DM Sans', sans-serif",
  },
  modal: {
    background: "#0c0f18",
    border: "1px solid rgba(245,158,11,0.18)",
    borderRadius: "20px", width: "100%", maxWidth: "920px",
    maxHeight: "92vh", overflow: "auto", position: "relative",
    boxShadow: "0 40px 80px rgba(0,0,0,0.75)",
  },
  closeBtn: {
    position: "absolute", top: "14px", right: "14px", zIndex: 10,
    width: "32px", height: "32px", borderRadius: "50%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#94a3b8", cursor: "pointer", fontSize: "0.88rem",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr" },
  imgWrap: {
    position: "relative", height: "400px",
    background: "#161b27", borderRadius: "20px 0 0 0", overflow: "hidden",
  },
  mainImg: { width: "100%", height: "100%", objectFit: "cover" },
  outOverlay: {
    position: "absolute", inset: 0, zIndex: 3,
    background: "rgba(8,10,15,0.72)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#ef4444", fontWeight: 700, fontSize: "0.9rem",
  },
  info: {
    padding: "26px", display: "flex", flexDirection: "column",
    maxHeight: "520px", overflowY: "auto",
  },
  cat: { fontSize: "0.66rem", color: "#f59e0b", fontFamily: "monospace", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" },
  brand: { fontSize: "0.72rem", color: "#64748b", fontWeight: 700, letterSpacing: "1px", marginBottom: "5px" },
  name: { fontSize: "1.3rem", fontWeight: 800, color: "#e2e8f0", lineHeight: 1.3, marginBottom: "10px" },
  reviews: { fontSize: "0.7rem", color: "#64748b" },
  price: { fontSize: "1.5rem", fontWeight: 800, background: "linear-gradient(135deg, #f59e0b, #fde68a)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  variantLabel: { fontSize: "0.67rem", color: "#64748b", fontFamily: "monospace", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" },
  variantBtn: { padding: "6px 14px", borderRadius: "8px", cursor: "pointer", fontSize: "0.82rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, transition: "all 0.15s" },
  specsBlock: { background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "10px", padding: "12px 14px", marginBottom: "14px" },
  specsTitle: { fontFamily: "monospace", fontSize: "0.66rem", color: "#f59e0b", marginBottom: "8px", letterSpacing: "1px" },
  spinner: { width: "36px", height: "36px", border: "3px solid rgba(245,158,11,0.15)", borderTopColor: "#f59e0b", borderRadius: "50%", animation: "spin 0.8s linear infinite" },
};