import { useState, useMemo } from "react";

const PRODUCTS = [
  { id: 1,  name: "Wireless Noise-Cancelling Headphones", price: 2499, category: "Electronics", rating: 4.8, reviews: 1240, badge: "Best Seller", emoji: "🎧" },
  { id: 2,  name: "Mechanical Keyboard — TKL", price: 1799, category: "Electronics", rating: 4.6, reviews: 876, badge: "Top Rated", emoji: "⌨️" },
  { id: 3,  name: "Ergonomic Desk Chair", price: 8999, category: "Furniture", rating: 4.7, reviews: 532, badge: "Staff Pick", emoji: "🪑" },
  { id: 4,  name: "Minimalist Leather Wallet", price: 649, category: "Accessories", rating: 4.5, reviews: 2100, badge: null, emoji: "👜" },
  { id: 5,  name: "Stainless Steel Water Bottle 1L", price: 399, category: "Lifestyle", rating: 4.9, reviews: 3400, badge: "New", emoji: "🧴" },
  { id: 6,  name: "Portable Phone Stand", price: 249, category: "Accessories", rating: 4.3, reviews: 654, badge: null, emoji: "📱" },
  { id: 7,  name: "USB-C Hub 7-in-1", price: 1299, category: "Electronics", rating: 4.6, reviews: 988, badge: "Popular", emoji: "🔌" },
  { id: 8,  name: "Scented Soy Candle Set", price: 599, category: "Lifestyle", rating: 4.8, reviews: 420, badge: "New", emoji: "🕯️" },
  { id: 9,  name: "Running Shoes Pro", price: 3499, category: "Sports", rating: 4.7, reviews: 1870, badge: "Best Seller", emoji: "👟" },
  { id: 10, name: "Yoga Mat Non-Slip 6mm", price: 799, category: "Sports", rating: 4.5, reviews: 2230, badge: null, emoji: "🧘" },
  { id: 11, name: "Wireless Earbuds TWS", price: 1599, category: "Electronics", rating: 4.6, reviews: 3100, badge: "Hot", emoji: "🎵" },
  { id: 12, name: "Smartwatch Series X", price: 5999, category: "Electronics", rating: 4.8, reviews: 760, badge: "New", emoji: "⌚" },
  { id: 13, name: "Bamboo Cutting Board Set", price: 449, category: "Kitchen", rating: 4.4, reviews: 540, badge: null, emoji: "🪵" },
  { id: 14, name: "French Press Coffee Maker", price: 899, category: "Kitchen", rating: 4.7, reviews: 1120, badge: "Staff Pick", emoji: "☕" },
  { id: 15, name: "Ceramic Dinner Set (6pc)", price: 1999, category: "Kitchen", rating: 4.5, reviews: 330, badge: null, emoji: "🍽️" },
  { id: 16, name: "Resistance Bands Set", price: 349, category: "Sports", rating: 4.4, reviews: 990, badge: null, emoji: "💪" },
  { id: 17, name: "Portable Bluetooth Speaker", price: 1899, category: "Electronics", rating: 4.7, reviews: 2050, badge: "Popular", emoji: "🔊" },
  { id: 18, name: "Essential Oil Diffuser", price: 699, category: "Lifestyle", rating: 4.6, reviews: 870, badge: null, emoji: "🌸" },
  { id: 19, name: "Wooden Bookshelf 5-Tier", price: 4299, category: "Furniture", rating: 4.5, reviews: 210, badge: null, emoji: "📚" },
  { id: 20, name: "Memory Foam Pillow", price: 1199, category: "Furniture", rating: 4.8, reviews: 1430, badge: "Best Seller", emoji: "🛏️" },
  { id: 21, name: "Sunglasses Polarised UV400", price: 799, category: "Accessories", rating: 4.5, reviews: 670, badge: null, emoji: "🕶️" },
  { id: 22, name: "Dumbbell Set 5kg Pair", price: 1499, category: "Sports", rating: 4.6, reviews: 880, badge: "Hot", emoji: "🏋️" },
  { id: 23, name: "Ceramic Coffee Mug Set", price: 499, category: "Kitchen", rating: 4.3, reviews: 760, badge: null, emoji: "🫖" },
  { id: 24, name: "Tote Bag Canvas XL", price: 299, category: "Accessories", rating: 4.4, reviews: 1540, badge: "New", emoji: "🛍️" },
];

const CATEGORIES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

const P = {
  50:  "#fff5f0",
  100: "#ffe8dc",
  200: "#ffd0b8",
  300: "#ffb08a",
  400: "#ff8c5a",
  500: "#f96b35",
  600: "#e85520",
  700: "#c04010",
  800: "#7a2a08",
};

const badgeColors = {
  "Best Seller": { bg: "#fff0e6", color: "#c04010" },
  "Top Rated":   { bg: "#e8f5e9", color: "#1b5e20" },
  "Staff Pick":  { bg: "#fce4ec", color: "#880e4f" },
  "New":         { bg: "#e3f2fd", color: "#0d47a1" },
  "Popular":     { bg: "#f3e5f5", color: "#4a148c" },
  "Hot":         { bg: "#fff3e0", color: "#bf360c" },
};

const StarRating = ({ rating }) => (
  <span style={{ color: "#f59e0b", fontSize: "12px" }}>
    {"★".repeat(Math.floor(rating))}
    {rating % 1 >= 0.5 ? "½" : ""}
    {"☆".repeat(5 - Math.floor(rating) - (rating % 1 >= 0.5 ? 1 : 0))}
    <span style={{ color: "#c4a89a", marginLeft: "4px", fontSize: "11px" }}>{rating}</span>
  </span>
);

export default function App() {
  const [cart, setCart] = useState({});
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const filtered = useMemo(() =>
    PRODUCTS.filter((p) =>
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    ), [category, search]);

  const cartItems = useMemo(() =>
    Object.entries(cart)
      .map(([id, qty]) => ({ ...PRODUCTS.find((p) => p.id === parseInt(id)), qty }))
      .filter(Boolean),
    [cart]);

  const totalQty   = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart]);
  const totalPrice = useMemo(() => cartItems.reduce((s, i) => s + i.price * i.qty, 0), [cartItems]);

  const addToCart      = (id) => setCart((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
  const removeFromCart = (id) => setCart((p) => { const n = { ...p }; delete n[id]; return n; });
  const updateQty      = (id, d) => setCart((p) => {
    const n = { ...p }; const q = (n[id] || 0) + d;
    if (q <= 0) delete n[id]; else n[id] = q; return n;
  });

  return (
    <div style={{ minHeight: "100vh", background: P[50], fontFamily: "'Inter','Segoe UI',sans-serif", color: P[800] }}>

      {/* ── Header ── */}
      <header style={{
        background: `linear-gradient(135deg, ${P[700]} 0%, ${P[500]} 100%)`,
        padding: "0 32px", height: "66px", display: "flex", alignItems: "center",
        justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100,
        boxShadow: `0 4px 20px ${P[300]}99`,
      }}>
        <div>
          <span style={{ color: "#fff", fontWeight: 900, fontSize: "22px", letterSpacing: "-0.5px" }}>🛒 Quickkart</span>
          <div style={{ color: P[200], fontSize: "11px", fontWeight: 500 }}>Fresh deals every day</div>
        </div>
        <button
          onClick={() => setCartOpen(true)}
          style={{
            background: "#fff", border: "none", borderRadius: "12px",
            color: P[700], padding: "10px 20px", cursor: "pointer", fontWeight: 800,
            fontSize: "14px", display: "flex", alignItems: "center", gap: "8px",
            boxShadow: `0 2px 8px ${P[300]}55`,
          }}>
          🛒 Cart
          {totalQty > 0 && (
            <span style={{
              background: P[600], borderRadius: "50%", width: "20px", height: "20px",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "11px", fontWeight: 800, color: "#fff",
            }}>{totalQty}</span>
          )}
        </button>
      </header>

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "28px 24px" }}>

        {/* ── Hero Banner ── */}
        <div style={{
          background: `linear-gradient(135deg, ${P[100]} 0%, #fff8f5 100%)`,
          borderRadius: "20px", padding: "26px 32px", marginBottom: "26px",
          border: `1px solid ${P[200]}`, display: "flex",
          justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <div style={{ fontSize: "26px", fontWeight: 900, color: P[700], marginBottom: "4px" }}>Summer Sale is Live 🎉</div>
            <div style={{ color: P[500], fontSize: "14px" }}>{PRODUCTS.length} curated products · Free delivery on all orders</div>
          </div>
          <div style={{ fontSize: "36px", letterSpacing: "6px" }}>🛍️🎧⌚</div>
        </div>

        {/* ── Toolbar ── */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "20px", flexWrap: "wrap", alignItems: "center" }}>
          <input
            style={{
              flex: 1, minWidth: "200px", padding: "11px 16px", borderRadius: "12px",
              border: `2px solid ${P[200]}`, fontSize: "14px", outline: "none",
              background: "#fff", color: P[800],
            }}
            placeholder="🔍 Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button key={cat} onClick={() => setCategory(cat)} style={{
                padding: "9px 16px", borderRadius: "10px",
                border: `2px solid ${active ? P[500] : P[200]}`,
                background: active ? P[500] : "#fff",
                color: active ? "#fff" : P[600],
                cursor: "pointer", fontWeight: 700, fontSize: "12px",
                transition: "all 0.15s", whiteSpace: "nowrap",
              }}>{cat}</button>
            );
          })}
        </div>

        <div style={{ fontSize: "13px", color: P[400], marginBottom: "16px", fontWeight: 600 }}>
          Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        </div>

        {/* ── Grid ── */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: P[300] }}>
            <div style={{ fontSize: "48px" }}>🔍</div>
            <div style={{ fontWeight: 700, marginTop: "12px", color: P[500] }}>No products found</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: "18px" }}>
            {filtered.map((product) => {
              const inCart = cart[product.id] || 0;
              const bc = badgeColors[product.badge] || {};
              return (
                <div key={product.id}
                  style={{
                    background: "#fff", borderRadius: "18px", padding: "20px",
                    boxShadow: `0 2px 8px ${P[100]}`, display: "flex",
                    flexDirection: "column", gap: "8px", transition: "box-shadow 0.2s, transform 0.2s",
                    border: `1px solid ${P[100]}`,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 10px 30px ${P[200]}`; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = `0 2px 8px ${P[100]}`; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ fontSize: "38px", background: P[50], borderRadius: "14px", padding: "16px", textAlign: "center" }}>
                    {product.emoji}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "10px", fontWeight: 700, color: P[500], textTransform: "uppercase", letterSpacing: "0.8px" }}>
                      {product.category}
                    </span>
                    {product.badge && (
                      <span style={{
                        background: bc.bg, color: bc.color, fontSize: "10px", fontWeight: 800,
                        padding: "2px 8px", borderRadius: "99px", letterSpacing: "0.5px", textTransform: "uppercase",
                      }}>{product.badge}</span>
                    )}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "14px", color: P[800], lineHeight: 1.35 }}>{product.name}</div>
                  <StarRating rating={product.rating} />
                  <div style={{ color: "#c4a89a", fontSize: "10px" }}>{product.reviews.toLocaleString()} reviews</div>
                  <div style={{ fontWeight: 900, fontSize: "19px", color: P[700] }}>₹{product.price.toLocaleString("en-IN")}</div>

                  {inCart === 0 ? (
                    <button
                      onClick={() => addToCart(product.id)}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                      style={{
                        background: `linear-gradient(135deg, ${P[600]} 0%, ${P[400]} 100%)`,
                        color: "#fff", border: "none", borderRadius: "10px", padding: "11px",
                        fontWeight: 700, fontSize: "14px", cursor: "pointer", width: "100%",
                        marginTop: "auto", boxShadow: `0 3px 10px ${P[200]}`,
                      }}>+ Add to Cart</button>
                  ) : (
                    <div style={{
                      display: "flex", alignItems: "center", marginTop: "auto",
                      borderRadius: "10px", overflow: "hidden", border: `2px solid ${P[400]}`,
                    }}>
                      <button onClick={() => updateQty(product.id, -1)} style={{
                        background: P[500], color: "#fff", border: "none",
                        width: "40px", height: "40px", cursor: "pointer", fontSize: "20px",
                        fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
                      }}>−</button>
                      <span style={{ flex: 1, textAlign: "center", fontWeight: 800, fontSize: "15px", color: P[800] }}>{inCart}</span>
                      <button onClick={() => updateQty(product.id, 1)} style={{
                        background: P[500], color: "#fff", border: "none",
                        width: "40px", height: "40px", cursor: "pointer", fontSize: "20px",
                        fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
                      }}>+</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ── Cart Drawer ── */}
      {cartOpen && (
        <>
          <div style={{ position: "fixed", inset: 0, background: "rgba(61,21,4,0.4)", zIndex: 200, backdropFilter: "blur(3px)" }}
            onClick={() => setCartOpen(false)} />
          <div style={{
            position: "fixed", right: 0, top: 0, bottom: 0, width: "min(420px,100vw)",
            background: "#fff", zIndex: 201, display: "flex", flexDirection: "column",
            boxShadow: `-8px 0 40px ${P[200]}`,
          }}>
            {/* Drawer Header */}
            <div style={{
              padding: "22px 24px 18px",
              background: `linear-gradient(135deg, ${P[700]} 0%, ${P[500]} 100%)`,
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <div style={{ fontWeight: 900, fontSize: "20px", color: "#fff" }}>
                🛒 Your Cart {totalQty > 0 && `(${totalQty})`}
              </div>
              <button onClick={() => setCartOpen(false)} style={{
                background: "rgba(255,255,255,0.25)", border: "none", borderRadius: "8px",
                width: "34px", height: "34px", cursor: "pointer", fontSize: "16px",
                display: "flex", alignItems: "center", justifyContent: "center", color: "#fff",
              }}>✕</button>
            </div>

            {/* Drawer Body */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: "center", padding: "60px 20px", color: P[300] }}>
                  <div style={{ fontSize: "56px" }}>🛒</div>
                  <div style={{ fontWeight: 700, fontSize: "16px", color: P[500], marginTop: "10px" }}>Cart is empty</div>
                  <div style={{ fontSize: "13px", marginTop: "4px" }}>Add some items to get started!</div>
                </div>
              ) : cartItems.map((item) => (
                <div key={item.id} style={{
                  display: "flex", gap: "12px", alignItems: "center",
                  padding: "14px", background: P[50], borderRadius: "14px",
                  border: `1px solid ${P[100]}`,
                }}>
                  <div style={{ fontSize: "28px", background: "#fff", borderRadius: "10px", padding: "8px", flexShrink: 0 }}>
                    {item.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: "13px", color: P[800], lineHeight: 1.3 }}>{item.name}</div>
                    <div style={{ fontWeight: 800, color: P[600], fontSize: "13px" }}>
                      ₹{(item.price * item.qty).toLocaleString("en-IN")}
                      {item.qty > 1 && <span style={{ color: "#c4a89a", fontWeight: 500 }}> (₹{item.price.toLocaleString("en-IN")} × {item.qty})</span>}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "4px" }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{
                        background: P[100], border: "none", borderRadius: "6px",
                        width: "26px", height: "26px", cursor: "pointer", fontSize: "15px",
                        fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", color: P[700],
                      }}>−</button>
                      <span style={{ fontWeight: 800, fontSize: "14px", minWidth: "22px", textAlign: "center" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} style={{
                        background: P[100], border: "none", borderRadius: "6px",
                        width: "26px", height: "26px", cursor: "pointer", fontSize: "15px",
                        fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", color: P[700],
                      }}>+</button>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{
                    background: "none", border: "none", color: P[300], cursor: "pointer",
                    fontSize: "18px", marginLeft: "auto", flexShrink: 0,
                  }}>🗑</button>
                </div>
              ))}
            </div>

            {/* Drawer Footer */}
            {cartItems.length > 0 && (
              <div style={{ padding: "18px 24px", borderTop: `1px solid ${P[100]}`, display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: P[400] }}>
                  <span>Subtotal ({totalQty} items)</span><span>₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: P[400] }}>
                  <span>Delivery</span><span style={{ color: "#22c55e", fontWeight: 700 }}>FREE</span>
                </div>
                <div style={{ height: "1px", background: P[100] }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: "19px", color: P[800] }}>
                  <span>Total</span><span>₹{totalPrice.toLocaleString("en-IN")}</span>
                </div>
                <button
                  onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                  onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  style={{
                    background: `linear-gradient(135deg, ${P[700]} 0%, ${P[500]} 100%)`,
                    color: "#fff", border: "none", borderRadius: "12px", padding: "15px",
                    fontWeight: 800, fontSize: "16px", cursor: "pointer", width: "100%",
                    boxShadow: `0 4px 14px ${P[300]}`,
                  }}>Proceed to Checkout →</button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
