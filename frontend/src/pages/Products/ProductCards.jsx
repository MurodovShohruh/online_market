import { useState } from "react";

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

function ProductCard({ product, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const price = product.actual_price || product.base_price;

  return (
    <div
      style={{
        ...S.card,
        transform: hovered ? "translateY(-8px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 24px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(245,158,11,0.2)"
          : "0 4px 20px rgba(0,0,0,0.25)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={S.imgWrap}>
        {product.is_featured && <span style={S.badge}>⭐ Top</span>}

        {product.main_image
          ? <img src={product.main_image} alt={product.name} style={S.img} />
          : <div style={{ ...S.img, display: "flex", alignItems: "center", justifyContent: "center", background: "#161b27", color: "#2d3748", fontSize: "3rem" }}>📦</div>
        }

        {!product.in_stock && (
          <div style={S.outOverlay}>Mavjud emas</div>
        )}

        <div style={{ ...S.hoverOverlay, opacity: hovered ? 1 : 0 }}>
          <button style={S.detailBtn} onClick={() => onOpen(product.slug)}>
            Batafsil ko'rish →
          </button>
        </div>
      </div>

      {/* Body */}
      <div style={S.body}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3px" }}>
          <p style={S.cat}>{product.category_name}</p>
          {product.brand && (
            <p style={{ fontSize: "0.62rem", color: "#64748b", fontWeight: 700 }}>{product.brand}</p>
          )}
        </div>

        <h3 style={S.name}>{product.name}</h3>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
          <Stars rating={product.average_rating} />
          <span style={S.reviews}>({product.reviews_count})</span>
        </div>

        <div style={{ marginBottom: "14px" }}>
          <div style={S.price}>{fmt(price)}</div>
          {product.gender && product.gender !== "unisex" && (
            <div style={{ fontSize: "0.65rem", color: "#4b5563", marginTop: "2px" }}>
              {{ men: "👔 Erkaklar", women: "👗 Ayollar", kids: "🧒 Bolalar" }[product.gender] || ""}
            </div>
          )}
        </div>

        <button
          style={{
            ...S.btn,
            opacity: product.in_stock ? 1 : 0.5,
            cursor: product.in_stock ? "pointer" : "not-allowed",
          }}
          disabled={!product.in_stock}
          onClick={() => onOpen(product.slug)}
        >
          <span>🛍</span>
          <span>Mahsulotga o'tish</span>
        </button>
      </div>
    </div>
  );
}

export default ProductCard

const S = {
  card: {
    background: "#0c0f18",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px", overflow: "hidden",
    transition: "all 0.3s cubic-bezier(0.34,1.2,0.64,1)",
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
  },
  imgWrap: {
    position: "relative", height: "220px",
    background: "#161b27", overflow: "hidden",
  },
  img: {
    width: "100%", height: "100%", objectFit: "cover",
    transition: "transform 0.4s ease",
  },
  badge: {
    position: "absolute", top: "10px", left: "10px", zIndex: 2,
    background: "rgba(245,158,11,0.9)", color: "#0a0a0a",
    fontSize: "0.65rem", fontWeight: 800, padding: "3px 9px", borderRadius: "6px",
  },
  outOverlay: {
    position: "absolute", inset: 0, zIndex: 3,
    background: "rgba(8,10,15,0.72)",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "#ef4444", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "1px",
  },
  hoverOverlay: {
    position: "absolute", inset: 0, zIndex: 4,
    background: "rgba(8,10,15,0.65)",
    display: "flex", alignItems: "center", justifyContent: "center",
    transition: "opacity 0.22s ease",
  },
  detailBtn: {
    background: "linear-gradient(135deg, #f59e0b, #d97706)",
    border: "none", color: "#0a0a0a",
    padding: "10px 22px", borderRadius: "8px",
    fontWeight: 700, fontSize: "0.84rem", cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
  },
  body: { padding: "15px 16px 18px" },
  cat: {
    fontSize: "0.62rem", color: "#f59e0b",
    fontFamily: "monospace", letterSpacing: "1px", textTransform: "uppercase",
  },
  name: {
    fontSize: "0.93rem", fontWeight: 700, color: "#e2e8f0",
    marginBottom: "10px", lineHeight: 1.4, marginTop: "4px",
  },
  reviews: { fontSize: "0.68rem", color: "#4b5563" },
  price: { fontSize: "1.08rem", fontWeight: 800, color: "#f59e0b" },
  btn: {
    width: "100%", padding: "10px",
    background: "rgba(245,158,11,0.07)",
    border: "1px solid rgba(245,158,11,0.3)",
    color: "#f59e0b", borderRadius: "10px",
    fontWeight: 700, fontSize: "0.8rem",
    cursor: "pointer", transition: "all 0.2s",
    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
    fontFamily: "'DM Sans', sans-serif",
  },
};