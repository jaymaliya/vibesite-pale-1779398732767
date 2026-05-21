"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";

export default function ShopPage() {
  const { addItem } = useCart() ?? { addItem: () => {} };
  const router = useRouter();

  const products = [
  { id: 1, img: "/product-1.jpg", name: "scoop pale pistachio", description: "A scoop of pale pistachio green ice cream, topped with chopped pistachios, in a light", price: 0, badge: "NEW" },
  { id: 2, img: "/product-2.jpg", name: "Six bright yellow", description: "Six bright yellow ice cream scoops with orange pieces in a shallow, rustic beige ceramic", price: 30, badge: "" },
  { id: 3, img: "/product-3.jpg", name: "cream-colored ceramic bowl", description: "A cream-colored ceramic bowl holds multiple scoops of rich brown chocolate ice cream.", price: 40, badge: "" },
  { id: 4, img: "/product-4.jpg", name: "chunky white ceramic", description: "A chunky white ceramic footed bowl with a navy blue scroll pattern, holding scoops of", price: 50, badge: "" }
];

  const filters = ["All", "Bestsellers", "Dairy-Free", "Nutty", "Fruity"];
  const [activeFilter, setActiveFilter] = useState("All");
  const [addedStates, setAddedStates] = useState<Record<number, boolean>>({});
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [footerEmail, setFooterEmail] = useState("");
  const [footerSubscribed, setFooterSubscribed] = useState(false);
  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    revealRefs.current.forEach((el) => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const addRevealRef = (el: HTMLElement | null, index: number) => {
    revealRefs.current[index] = el;
  };

  const handleAddToCart = (p: typeof products[0]) => {
    addItem({ id: crypto.randomUUID(), name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedStates((prev) => ({ ...prev, [p.id]: true }));
    setTimeout(() => setAddedStates((prev) => ({ ...prev, [p.id]: false })), 1500);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(""); }
  };

  const handleFooterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (footerEmail.trim()) { setFooterSubscribed(true); setFooterEmail(""); }
  };

  const revealStyle: React.CSSProperties = {
    opacity: 0,
    transform: "translateY(24px)",
    transition: "opacity 500ms ease-out, transform 500ms ease-out",
  };

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Fraunces:ital,wght@1,700&display=swap"
        rel="stylesheet"
      />
      <style>{`
        body { background-color: #FAF7F2; }
        :root { --bg:#FAF7F2; --surface:#D4C5B0; --primary:#1A1A1A; --accent:#9B8B6F; --text:#1A1A1A; --muted:#C9B8A3; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .reveal-visible { opacity: 1 !important; transform: translateY(0) !important; }
        .card-hover { transition: transform 300ms cubic-bezier(0.4,0,0.2,1), box-shadow 300ms cubic-bezier(0.4,0,0.2,1); }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(155,139,111,0.22); }
        .btn-scale { transition: transform 200ms ease; }
        .btn-scale:hover { transform: scale(1.02); }
        .btn-scale:active { transform: scale(0.98); }
        .img-zoom { transition: transform 600ms ease; }
        .img-zoom:hover { transform: scale(1.05); }
        .circular-img-zoom { transition: transform 300ms ease; }
        .circular-img-zoom:hover { transform: scale(1.02); }
        :focus-visible { outline: 2px solid #9B8B6F; outline-offset: 2px; }
        @media (max-width: 768px) {
          .shop-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .circular-row { flex-direction: column !important; align-items: center !important; }
          .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .editorial-split { grid-template-columns: 1fr !important; }
          .hero-inner { flex-direction: column !important; padding: 64px 24px !important; }
          .hero-text { max-width: 100% !important; }
        }
        @media (max-width: 480px) {
          .shop-grid { grid-template-columns: 1fr !important; }
        }
        .filter-pill { transition: background-color 150ms ease-out, color 150ms ease-out; }
        .ghost-btn-hover { transition: background-color 200ms ease, color 200ms ease; }
        .ghost-btn-hover:hover { background-color: #9B8B6F !important; color: #fff !important; }
        .mobile-overlay { transform: translateX(-100%); transition: transform 300ms ease-out; }
        .mobile-overlay.open { transform: translateX(0); }
        .nav-link-hover { transition: color 150ms ease; }
        .nav-link-hover:hover { color: #9B8B6F !important; }
      `}</style>

      {/* STICKY NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: navScrolled ? "#FAF7F2" : "transparent",
        borderBottom: navScrolled ? "1px solid #EEEEEE" : "none",
        transition: "background-color 200ms ease-in-out, border-bottom 200ms ease-in-out",
        fontFamily: "'DM Sans', sans-serif",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <div onClick={() => router.push("/")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="80" height="32" viewBox="0 0 80 32" fill="none">
              <text x="0" y="24" fontFamily="'Fraunces', serif" fontStyle="italic" fontWeight="700" fontSize="28" fill={navScrolled ? "#1A1A1A" : "#1A1A1A"}>Pale</text>
            </svg>
          </div>

          {/* Desktop Nav Links */}
          <div style={{ display: "flex", gap: 40, alignItems: "center" }} className="desktop-nav">
            {[
              { label: "Flavours", action: () => router.push("/shop") },
              { label: "Seasonal", action: () => router.push("/shop") },
              { label: "Our Story", action: () => router.push("/") },
              { label: "Gifts", action: () => router.push("/shop") },
            ].map((link) => (
              <button key={link.label} onClick={link.action}
                className="nav-link-hover"
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, fontWeight: 500, color: navScrolled ? "#1A1A1A" : "#1A1A1A", letterSpacing: "0.01em", fontFamily: "'DM Sans', sans-serif" }}>
                {link.label}
              </button>
            ))}
          </div>

          {/* Cart icon */}
          <button onClick={() => router.push("/checkout")} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: 4 }} aria-label="View cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={navScrolled ? "#1A1A1A" : "#1A1A1A"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </button>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileNavOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", display: "none", padding: 4 }} className="hamburger-btn" aria-label="Open menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-overlay ${mobileNavOpen ? "open" : ""}`}
        style={{ position: "fixed", inset: 0, backgroundColor: "#FAF7F2", zIndex: 200, display: "flex", flexDirection: "column", padding: "32px 40px", fontFamily: "'DM Sans', sans-serif" }}>
        <button onClick={() => setMobileNavOpen(false)} style={{ alignSelf: "flex-end", background: "none", border: "none", cursor: "pointer" }} aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 8 }}>
          {[
            { label: "Flavours", action: () => { router.push("/shop"); setMobileNavOpen(false); } },
            { label: "Seasonal", action: () => { router.push("/shop"); setMobileNavOpen(false); } },
            { label: "Our Story", action: () => { router.push("/"); setMobileNavOpen(false); } },
            { label: "Gifts", action: () => { router.push("/shop"); setMobileNavOpen(false); } },
          ].map((link) => (
            <button key={link.label} onClick={link.action}
              style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", fontSize: 24, fontWeight: 500, color: "#1A1A1A", height: 48, fontFamily: "'DM Sans', sans-serif" }}>
              {link.label}
            </button>
          ))}
        </div>
      </div>

      <main style={{ backgroundColor: "var(--bg)", fontFamily: "'DM Sans', sans-serif", paddingTop: 72 }}>

        {/* SHOP HERO BANNER */}
        <section style={{ backgroundColor: "#E6F0F2", paddingTop: 96, paddingBottom: 96, overflow: "hidden" }}>
          <div className="hero-inner" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 48px", display: "flex", alignItems: "center", gap: 64, justifyContent: "space-between" }}>
            <div className="hero-text" style={{ maxWidth: 560 }}>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "'DM Sans', sans-serif", display: "block", marginBottom: 16 }}>
                Artisanal · Small Batch · Made in India
              </span>
              <h1 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(3rem, 6.5vw, 5.2rem)", letterSpacing: "-0.03em", lineHeight: 1.05, color: "var(--text)", marginBottom: 24 }}>
                Every flavour,<br />a quiet moment.
              </h1>
              <p style={{ fontSize: "1.125rem", lineHeight: 1.7, color: "#4A4A4A", maxWidth: 440, marginBottom: 32 }}>
                Browse our full collection of handcrafted frozen scoops — each one made with real ingredients and quiet intention.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 32 }}>
                <button onClick={() => router.push("/shop")}
                  className="btn-scale"
                  style={{ height: 56, padding: "0 32px", backgroundColor: "#4A6D56", color: "#fff", border: "none", borderRadius: 4, fontSize: 17, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                  Explore Flavours
                </button>
              </div>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap", fontSize: 14, color: "#6B6B6B" }}>
                <span>⭐ 4.9 / 5</span>
                <span>12,000+ happy customers</span>
                <span>Free shipping over ₹999</span>
              </div>
            </div>
            <div style={{ flex: "0 0 auto", width: "min(45%, 480px)", overflow: "hidden", borderRadius: 24, boxShadow: "0 40px 80px -20px rgba(155,139,111,0.25)", filter: "drop-shadow(0px 10px 40px rgba(0,0,0,0.08))" }}>
              <img src="/product-1.jpg" alt="Pale pistachio ice cream scoop in a light teal ceramic bowl"
                className="img-zoom"
                style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block" }} />
            </div>
          </div>
        </section>

        {/* FILTER PILLS + GRID */}
        <section style={{ maxWidth: 1280, margin: "0 auto", padding: "96px 48px" }}>
          <div ref={(el) => addRevealRef(el, 0)} style={{ ...revealStyle }}>
            <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 16 }}>
              The Collection
            </span>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2.5rem, 4.5vw, 4rem)", letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 48 }}>
              Our Flavours
            </h2>

            {/* Filter Pills */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 48 }}>
              {filters.map((f) => (
                <button key={f} onClick={() => setActiveFilter(f)}
                  className="filter-pill btn-scale"
                  style={{
                    height: 32, padding: "0 16px", borderRadius: 9999, fontSize: 14, fontWeight: 400, cursor: "pointer", border: activeFilter === f ? "none" : "1px solid #CCCCCC",
                    backgroundColor: activeFilter === f ? "#4A6D56" : "transparent",
                    color: activeFilter === f ? "#fff" : "#4A4A4A",
                    fontFamily: "'DM Sans', sans-serif",
                  }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="shop-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {products.map((p, i) => (
              <article key={p.id}
                ref={(el) => addRevealRef(el, i + 1)}
                className="card-hover"
                style={{ ...revealStyle, transitionDelay: `${i * 80}ms`, backgroundColor: "#fff", borderRadius: 8, overflow: "hidden", cursor: "pointer" }}
              >
                {/* Card Image */}
                <div style={{ overflow: "hidden" }} onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}>
                  <img src={p.img} alt={p.description}
                    className="img-zoom"
                    style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", display: "block" }} />
                </div>

                {/* Card Info */}
                <div style={{ padding: "16px 16px 0" }}>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1A1A1A", letterSpacing: "-0.01em", marginBottom: 4, textTransform: "capitalize" }}>{p.name}</h3>
                  <p style={{ fontSize: 14, color: "#6B6B6B", marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.description}</p>
                  <p style={{ fontSize: 16, fontWeight: 600, color: "#4A6D56", marginBottom: 16 }}>₹{p.price.toLocaleString("en-IN")}</p>
                </div>

                {/* Add to Cart + View */}
                <div style={{ borderTop: "1px solid #E0E0E0", display: "flex" }}>
                  <button
                    onClick={() => handleAddToCart(p)}
                    className="ghost-btn-hover btn-scale"
                    style={{ flex: 1, height: 44, border: "none", borderRight: "1px solid #E0E0E0", backgroundColor: "transparent", color: "#4A6D56", fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                    {addedStates[p.id] ? "Added ✓" : "Add to Cart"}
                  </button>
                  <button
                    onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}
                    className="ghost-btn-hover btn-scale"
                    style={{ flex: 1, height: 44, border: "none", backgroundColor: "transparent", color: "#4A6D56", fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                    View Flavour
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* VISUAL FINGERPRINT — Circular images with SVG curved text */}
        <section style={{ backgroundColor: "#F0EDE8", padding: "96px 48px" }}>
          <div ref={(el) => addRevealRef(el, 10)} style={{ ...revealStyle, maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 16 }}>The Ingredients</span>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "-0.02em", color: "var(--text)" }}>
                Sourced with intention
              </h2>
            </div>
            <div className="circular-row" style={{ display: "flex", justifyContent: "center", gap: 64, flexWrap: "wrap" }}>
              {[
                { img: "/product-1.jpg", label: "Pistachio · Raw & Roasted", alt: "Pale pistachio ice cream ingredient spotlight" },
                { img: "/product-2.jpg", label: "Valencia Orange · Sun-Dried", alt: "Bright citrus orange ice cream ingredient" },
                { img: "/product-3.jpg", label: "Cocoa · Single Origin", alt: "Rich chocolate ice cream ingredient" },
                { img: "/product-4.jpg", label: "Vanilla Bean · Madagascar", alt: "Vanilla bean ice cream ingredient spotlight" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
                  {/* Circular image */}
                  <div style={{ width: 180, height: 180, borderRadius: "50%", overflow: "hidden", boxShadow: "0 8px 32px rgba(155,139,111,0.2)" }}>
                    <img src={item.img} alt={item.alt}
                      className="circular-img-zoom"
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
                  </div>
                  {/* SVG curved text below circle */}
                  <svg width="220" height="40" viewBox="0 0 220 40" style={{ marginTop: -8 }}>
                    <defs>
                      <path id={`curve-${i}`} d="M 10 30 Q 110 5 210 30" />
                    </defs>
                    <text fontFamily="'DM Sans', sans-serif" fontSize="13" fontWeight="500" letterSpacing="0.03em" fill="#6B6B6B">
                      <textPath href={`#curve-${i}`} startOffset="50%" textAnchor="middle">
                        {item.label}
                      </textPath>
                    </text>
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEASONAL COLLECTION HIGHLIGHT — Editorial asymmetric split */}
        <section style={{ overflow: "hidden" }}>
          <div ref={(el) => addRevealRef(el, 11)} className="editorial-split" style={{ ...revealStyle, display: "grid", gridTemplateColumns: "60fr 40fr", minHeight: 480 }}>
            {/* Left: image */}
            <div style={{ overflow: "hidden", position: "relative" }}>
              <img src="/product-2.jpg" alt="Six bright yellow citrus ice cream scoops in a rustic beige ceramic bowl"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", transition: "transform 280ms ease-out" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
            </div>
            {/* Right: text */}
            <div style={{ backgroundColor: "#F9F8F6", padding: "64px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 16 }}>
                This Season
              </span>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2.5rem, 4.5vw, 4rem)", letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 20, lineHeight: 1.08 }}>
                Summer's brightest scoop.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.6, color: "#4A4A4A", maxWidth: "45ch", marginBottom: 32 }}>
                This summer, we're channeling the warmth of Valencia oranges into every pale, golden scoop. Made in small batches while the season lasts.
              </p>
              <button onClick={() => router.push("/shop")}
                className="btn-scale"
                style={{ alignSelf: "flex-start", height: 52, padding: "0 28px", backgroundColor: "#4A6D56", color: "#fff", border: "none", borderRadius: 4, fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                Discover Seasonal
              </button>
            </div>
          </div>
        </section>

        {/* OUR PROCESS — Ingredient Transparency */}
        <section style={{ backgroundColor: "#FDFBF8", padding: "96px 48px" }}>
          <div ref={(el) => addRevealRef(el, 12)} className="editorial-split" style={{ ...revealStyle, maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
            <div style={{ overflow: "hidden", borderRadius: 16 }}>
              <img src="/product-3.jpg" alt="Rich chocolate ice cream close-up, showcasing texture and quality"
                style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", objectPosition: "center", display: "block", borderRadius: 16, transition: "transform 600ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")} />
            </div>
            <div style={{ padding: "48px 0" }}>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 16 }}>How We Work</span>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(1.8rem, 3vw, 2.8rem)", letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 24 }}>
                Nothing hidden, nothing rushed.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "#4A4A4A", marginBottom: 20 }}>
                Every batch at Pale starts with a single question: does this ingredient deserve to be here? We source whole pistachios from certified farms, vanilla beans direct from Madagascar, and cocoa from traceable single-origin estates.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: "#4A4A4A" }}>
                Our base is churned slowly in small 10-litre batches, never rushed, never over-processed. The result is a texture that's dense with flavour and pale in colour — exactly as it should be.
              </p>
            </div>
          </div>
        </section>

        {/* FEATURED EDITORIAL */}
        <section style={{ position: "relative", overflow: "hidden", minHeight: 480 }}>
          <img src="/product-4.jpg" alt="Vanilla bean ice cream lifestyle shot"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5))" }} />
          <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 480, padding: "96px 24px" }}>
            <div ref={(el) => addRevealRef(el, 13)} style={{ ...revealStyle, maxWidth: 760, padding: 48, backgroundColor: "rgba(255,255,255,0.92)", borderRadius: 8, textAlign: "center" }}>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", letterSpacing: "-0.02em", color: "#1A1A1A", marginBottom: 24 }}>
                Pair it with intention.
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: "#4A4A4A", maxWidth: 520, margin: "0 auto 32px" }}>
                Pistachio alongside a bitter espresso. Vanilla bean with a drizzle of raw honey. Citrus with a sliver of dark chocolate. We believe the best pairings are the ones you discover quietly, on a slow afternoon.
              </p>
              <button onClick={() => router.push("/")}
                className="btn-scale"
                style={{ height: 44, padding: "0 28px", backgroundColor: "transparent", color: "#1A1A1A", border: "1px solid #1A1A1A", borderRadius: 4, fontSize: 15, fontWeight: 500, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                Read the Story
              </button>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ backgroundColor: "#F8F8F8", padding: "96px 48px" }}>
          <div ref={(el) => addRevealRef(el, 14)} style={{ ...revealStyle, maxWidth: 1280, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <span style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", display: "block", marginBottom: 16 }}>What People Say</span>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "-0.02em", color: "#1A1A1A" }}>
                Quiet moments, loud love.
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
              {[
                { quote: "The pistachio scoop is unlike anything I've had. Pale, delicate, and completely honest in flavour.", author: "Priya M., Mumbai" },
                { quote: "Finally an ice cream that feels grown-up. No artificial anything, just the real thing in a beautiful bowl.", author: "Arjun K., Bengaluru" },
                { quote: "I ordered the citrus on a whim and now it's the only thing I think about on hot afternoons.", author: "Sneha R., Delhi" },
                { quote: "The vanilla bean is extraordinary. You can actually see the specks. That's how you know it's real.", author: "Rohan D., Pune" },
              ].map((t, i) => (
                <div key={i} ref={(el) => addRevealRef(el, 15 + i)} style={{ ...revealStyle, transitionDelay: `${i * 80}ms`, backgroundColor: "#fff", borderRadius: 8, padding: 40, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontStyle: "italic", fontSize: 20, lineHeight: 1.6, color: "#333" }}>
                    "{t.quote}"
                  </p>
                  <p style={{ marginTop: 16, fontSize: 14, fontWeight: 600, color: "#6B6B6B", fontFamily: "'DM Sans', sans-serif" }}>— {t.author}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section style={{ backgroundColor: "#E6F0F2", padding: "96px 24px" }}>
          <div ref={(el) => addRevealRef(el, 20)} style={{ ...revealStyle, maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 28, fontWeight: 600, color: "#1A1A1A", marginBottom: 16 }}>
              Stay in the loop
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "#4A4A4A", marginBottom: 32 }}>
              New flavours, seasonal drops, and small stories — delivered quietly to your inbox.
            </p>
            {subscribed ? (
              <p style={{ fontSize: 18, fontWeight: 600, color: "#4A6D56" }}>Thank you for subscribing! 🤍</p>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: "flex", justifyContent: "center", gap: 0, flexWrap: "nowrap" }}>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required
                  style={{ height: 52, flex: "1 1 auto", maxWidth: 320, border: "1px solid #CCCCCC", borderRight: "none", borderRadius: "4px 0 0 4px", padding: "0 16px", fontSize: 16, fontFamily: "'DM Sans', sans-serif", backgroundColor: "#fff", color: "#1A1A1A", outline: "none" }} />
                <button type="submit"
                  className="btn-scale"
                  style={{ height: 52, padding: "0 24px", backgroundColor: "#4A6D56", color: "#fff", border: "none", borderRadius: "0 4px 4px 0", fontSize: 16, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "'DM Sans', sans-serif" }}>
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ backgroundColor: "#F9F8F6", padding: "80px 48px 0", fontFamily: "'DM Sans', sans-serif" }}>
          <div className="footer-grid" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1.5fr", gap: 64, paddingBottom: 64 }}>
            {/* Col 1: Brand */}
            <div>
              <div onClick={() => router.push("/")} style={{ cursor: "pointer", marginBottom: 16 }}>
                <svg width="120" height="40" viewBox="0 0 120 40"><text x="0" y="32" fontFamily="'Fraunces', serif" fontStyle="italic" fontWeight="700" fontSize="36" fill="#1A1A1A">Pale</text></svg>
              </div>
              <p style={{ fontSize: 14, color: "#6B6B6B", lineHeight: 1.7, marginBottom: 24, maxWidth: "26ch" }}>Crafted with care, savored with joy.</p>
              <div style={{ display: "flex", gap: 16 }}>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: "#6B6B6B", transition: "color 150ms" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#4A6D56")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B6B")}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                  </svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: "#6B6B6B", transition: "color 150ms" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#4A6D56")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B6B")}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Col 2: Shop */}
            <div>
              <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "#1A1A1A", marginBottom: 20 }}>Shop</p>
              {[
                { label: "Flavours", action: () => router.push("/shop") },
                { label: "Gift Cards", action: () => router.push("/shop") },
                { label: "Wholesale", action: () => router.push("/shop") },
              ].map((link) => (
                <button key={link.label} onClick={link.action}
                  style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontSize: 15, color: "#4A4A4A", lineHeight: 2, padding: 0, fontFamily: "'DM Sans', sans-serif", textAlign: "left" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#4A6D56")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A4A")}>
                  {link.label}
                </button>
              ))}
            </div>

            {/* Col 3: Learn */}
            <div>
              <p style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "#1A1A1A", marginBottom: 20 }}>Learn</p>
              {[
                { label: "Our Story", action: () => router.push("/") },
                { label: "Sourcing", action: () => router.push("/") },
                { label: "Press", action: () => router.push("/") },
              ].map((link) => (
                <button key={link.label} onClick={link.action}
                  style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontSize: 15, color: "#4A4A4A", lineHeight: 2, padding: 0, fontFamily: "'DM Sans', sans-serif", textAlign: "left" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#4A6D56")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A4A")}>
                  {link.label}
                </button>
              ))}
            </div>

            {/* Col 4: Newsletter */}
            <div>
              <p style={{ fontSize: 17, fontWeight: 600, color: "#1A1A1A", marginBottom: 8 }}>Stay in the loop</p>
              {footerSubscribed ? (
                <p style={{ fontSize: 15, color: "#4A6D56", marginTop: 16, fontWeight: 500 }}>Thank you! 🤍</p>
              ) : (
                <form onSubmit={handleFooterSubscribe} style={{ marginTop: 16 }}>
                  <input type="email" value={footerEmail} onChange={(e) => setFooterEmail(e.target.value)} placeholder="your@email.com" required
                    style={{ height: 44, width: "100%", border: "1px solid #CCCCCC", borderRadius: 4, padding: "0 16px", fontSize: 15, fontFamily: "'DM Sans', sans-serif", backgroundColor: "#fff", color: "#1A1A1A", outline: "none", display: "block", marginBottom: 10 }} />
                  <button type="submit" className="btn-scale"
                    style={{ height: 44, width: "100%", backgroundColor: "#4A6D56", color: "#fff", border: "none", borderRadius: 4, fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom strip */}
          <div style={{ borderTop: "1px solid #EEEEEE", maxWidth: 1280, margin: "0 auto", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 13, color: "#6B6B6B" }}>© 2025 Pale. All rights reserved.</span>
              <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "#6B6B6B", fontFamily: "'DM Sans', sans-serif", padding: 0 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#4A6D56")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B6B")}>
                Privacy Policy
              </button>
              <span style={{ fontSize: 13, color: "#CCCCCC" }}>·</span>
              <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "#6B6B6B", fontFamily: "'DM Sans', sans-serif", padding: 0 }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#4A6D56")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B6B")}>
                Terms
              </button>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {["Visa", "MC", "Amex", "UPI"].map((pay) => (
                <span key={pay} style={{ fontSize: 11, color: "#999", border: "1px solid #DDD", borderRadius: 4, padding: "2px 6px", fontFamily: "'DM Sans', sans-serif" }}>{pay}</span>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}