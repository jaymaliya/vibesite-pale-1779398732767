"use client";
export const dynamic = 'force-dynamic';

import { useRouter } from "next/navigation";
import { Suspense, useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../components/CartContext";

const products = [
  { id: 1, img: "/product-1.jpg", name: "scoop pale pistachio", description: "A scoop of pale pistachio green ice cream, topped with chopped pistachios, in a light teal ceramic bowl.", price: 599 },
  { id: 2, img: "/product-2.jpg", name: "Six bright yellow", description: "Six bright yellow ice cream scoops with orange pieces in a shallow, rustic beige ceramic bowl.", price: 30 },
  { id: 3, img: "/product-3.jpg", name: "cream-colored ceramic bowl", description: "A cream-colored ceramic bowl holds multiple scoops of rich brown chocolate ice cream.", price: 40 },
  { id: 4, img: "/product-4.jpg", name: "chunky white ceramic", description: "A chunky white ceramic footed bowl with a navy blue scroll pattern, holding scoops of pale vanilla bean ice cream.", price: 50 },
];

function ProductContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addItem } = useCart() ?? { addItem: () => {} };

  const paramImg = searchParams.get('img') ? decodeURIComponent(searchParams.get('img')!) : null;
  const paramName = searchParams.get('name') ? decodeURIComponent(searchParams.get('name')!) : null;
  const paramPrice = searchParams.get('price') ? Number(searchParams.get('price')) : null;

  const displayImg = paramImg ?? "/product-1.jpg";
  const displayName = paramName ?? "scoop pale pistachio";
  const displayPrice = paramPrice && paramPrice > 0 ? paramPrice : 599;

  const [selectedImg, setSelectedImg] = useState(displayImg);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [selectedFlavour, setSelectedFlavour] = useState("Pistachio");
  const [quantity, setQuantity] = useState(1);
  const [addedState, setAddedState] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const thumbImages = [displayImg, "/product-2.jpg", "/product-3.jpg", "/product-4.jpg"];
  const flavours = ["Pistachio", "Mango Saffron", "Dark Chocolate", "Vanilla Bean"];

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,700&family=DM+Sans:wght@400;500;600&display=swap');
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; }
      :root { --bg:#FAF7F2; --surface:#D4C5B0; --primary:#1A1A1A; --accent:#9B8B6F; --text:#1A1A1A; --muted:#C9B8A3; }
      .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.5s ease-out, transform 0.5s ease-out; }
      .reveal.visible { opacity: 1; transform: translateY(0); }
      .card-hover { transition: transform 300ms cubic-bezier(0.4,0,0.2,1), box-shadow 300ms cubic-bezier(0.4,0,0.2,1); }
      .card-hover:hover { transform: translateY(-4px); box-shadow: 0 16px 40px -8px rgba(26,26,26,0.15); }
      .focus-ring:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
      input:focus { outline: 2px solid var(--accent); outline-offset: 0; }
      @media (max-width: 768px) {
        .product-grid { grid-template-columns: 1fr !important; }
        .product-split { grid-template-columns: 1fr !important; }
        .related-grid { grid-template-columns: 1fr 1fr !important; }
        .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        .hide-mobile { display: none !important; }
        .show-mobile { display: flex !important; }
      }
      @media (min-width: 769px) {
        .show-mobile { display: none !important; }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
    return () => { if (document.body.contains(script)) document.body.removeChild(script); };
  }, []);

  const handleAddToCart = () => {
    addItem({ id: crypto.randomUUID(), name: displayName, price: displayPrice, quantity, image: displayImg });
    setAddedState(true);
    setShowToast(true);
    setTimeout(() => setAddedState(false), 1500);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleBuyNow = () => {
    addItem({ id: crypto.randomUUID(), name: displayName, price: displayPrice, quantity, image: displayImg });
    router.push('/checkout');
  };

  const handleRazorpay = async () => {
    const options = {
      key: "rzp_test_",
      amount: displayPrice * quantity * 100,
      currency: "INR",
      name: "Pale",
      description: displayName,
      handler: () => router.push('/checkout'),
      prefill: { email: "" },
      theme: { color: "#9B8B6F" },
    };
    if (typeof (window as any).Razorpay !== 'undefined') {
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } else {
      router.push('/checkout');
    }
  };

  const openLightbox = (idx: number) => { setLightboxIdx(idx); setLightboxOpen(true); };
  const closeLightbox = () => setLightboxOpen(false);
  const prevLightbox = () => setLightboxIdx((i) => (i - 1 + thumbImages.length) % thumbImages.length);
  const nextLightbox = () => setLightboxIdx((i) => (i + 1) % thumbImages.length);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: navScrolled ? "#FFFFFF" : "transparent",
        borderBottom: navScrolled ? "1px solid #EEEEEE" : "none",
        transition: "background-color 200ms ease-in-out, border-color 200ms ease-in-out",
        padding: "0 48px",
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", height: "72px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Desktop: Logo left */}
          <div className="hide-mobile" style={{ display: "flex", alignItems: "center" }}>
            <button className="focus-ring" onClick={() => router.push('/')} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center" }}>
              <svg width="80" height="32" viewBox="0 0 80 32" fill="none">
                <text x="0" y="24" fontFamily="Raleway, sans-serif" fontWeight="700" fontSize="26" fill={navScrolled ? "#1A1A1A" : "#1A1A1A"} letterSpacing="-1">pale</text>
              </svg>
            </button>
          </div>

          {/* Mobile: hamburger + logo + cart */}
          <div className="show-mobile" style={{ width: "100%", alignItems: "center", justifyContent: "space-between", padding: "0 24px" }}>
            <button className="focus-ring" onClick={() => setMobileNavOpen(true)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", display: "flex", flexDirection: "column", gap: "5px" }}>
              <span style={{ display: "block", width: "20px", height: "2px", background: navScrolled ? "#1A1A1A" : "#1A1A1A" }}></span>
              <span style={{ display: "block", width: "20px", height: "2px", background: navScrolled ? "#1A1A1A" : "#1A1A1A" }}></span>
              <span style={{ display: "block", width: "20px", height: "2px", background: navScrolled ? "#1A1A1A" : "#1A1A1A" }}></span>
            </button>
            <button className="focus-ring" onClick={() => router.push('/')} style={{ background: "none", border: "none", cursor: "pointer" }}>
              <svg width="60" height="28" viewBox="0 0 60 28" fill="none">
                <text x="0" y="22" fontFamily="Raleway, sans-serif" fontWeight="700" fontSize="22" fill="#1A1A1A" letterSpacing="-0.5">pale</text>
              </svg>
            </button>
            <button className="focus-ring" onClick={() => router.push('/checkout')} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: "8px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </button>
          </div>

          {/* Desktop: center nav */}
          <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: "40px", position: "absolute", left: "50%", transform: "translateX(-50%)" }}>
            {["Flavours", "Seasonal", "Our Story", "Gifts"].map(link => (
              <button key={link} className="focus-ring" onClick={() => router.push('/shop')} style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 500, letterSpacing: "0.01em",
                color: "#1A1A1A", transition: "color 200ms ease",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#9B8B6F")}
                onMouseLeave={e => (e.currentTarget.style.color = "#1A1A1A")}
              >{link}</button>
            ))}
          </div>

          {/* Desktop: cart right */}
          <button className="hide-mobile focus-ring" onClick={() => router.push('/checkout')} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: "8px", display: "flex" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </button>
        </div>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 200,
        backgroundColor: "#FFFFFF",
        transform: mobileNavOpen ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 300ms ease-out",
        display: "flex", flexDirection: "column", padding: "32px 32px",
      }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "48px" }}>
          <button className="focus-ring" onClick={() => setMobileNavOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        {["Flavours", "Seasonal", "Our Story", "Gifts"].map(link => (
          <button key={link} className="focus-ring" onClick={() => { setMobileNavOpen(false); router.push('/shop'); }} style={{
            background: "none", border: "none", cursor: "pointer", textAlign: "left",
            fontFamily: "'Raleway', sans-serif", fontSize: "24px", fontWeight: 600, color: "#1A1A1A",
            padding: "16px 0", borderBottom: "1px solid #F0ECE6", height: "64px",
          }}>{link}</button>
        ))}
      </div>

      {/* PRODUCT SECTION */}
      <section style={{ paddingTop: "96px", paddingBottom: "96px", background: "var(--bg)" }}>
        <div className="product-split" style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 48px", display: "grid", gridTemplateColumns: "55% 45%", gap: "64px", alignItems: "flex-start" }}>

          {/* LEFT: IMAGE GALLERY */}
          <div style={{ position: "sticky", top: "96px" }}>
            {/* Main image */}
            <div
              style={{ overflow: "hidden", borderRadius: "16px", background: "var(--surface)", cursor: "zoom-in", position: "relative" }}
              onClick={() => openLightbox(thumbImages.indexOf(selectedImg))}
            >
              <img
                src={selectedImg}
                alt={displayName}
                style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", transition: "transform 0.6s ease", filter: "drop-shadow(0px 10px 40px rgba(0,0,0,0.08))" }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              />
              <div style={{ position: "absolute", bottom: "16px", right: "16px", background: "rgba(255,255,255,0.85)", borderRadius: "8px", padding: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                <span style={{ fontSize: "12px", color: "#1A1A1A", fontWeight: 500 }}>View full</span>
              </div>
            </div>
            {/* Thumbnails */}
            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
              {thumbImages.map((img, idx) => (
                <button key={idx} className="focus-ring" onClick={() => setSelectedImg(img)} style={{
                  border: selectedImg === img ? "2px solid #9B8B6F" : "2px solid transparent",
                  borderRadius: "8px", padding: "2px", cursor: "pointer", background: "none",
                  transition: "border-color 150ms ease",
                }}>
                  <div style={{ width: "80px", height: "80px", overflow: "hidden", borderRadius: "6px", background: "var(--surface)" }}>
                    <img src={img} alt={`View ${idx + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: PRODUCT INFO */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px", paddingTop: "16px" }}>
            {/* Eyebrow */}
            <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "'DM Sans', sans-serif" }}>
              Artisanal · Small Batch · Made in India
            </span>

            {/* Name */}
            <h1 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 3rem)", lineHeight: 1.05, letterSpacing: "-0.02em", color: "var(--text)" }}>
              {displayName.split(' ').slice(0, 3).map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </h1>

            {/* Description */}
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.7, color: "#4A4A4A", maxWidth: "480px" }}>
              Delicately pale and irresistibly nutty — our pistachio ice cream is slow-churned with real Iranian pistachios and whole milk from small-batch dairy farms. Topped with hand-chopped roasted pistachios, served in our signature light teal ceramic bowl.
            </p>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
              <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "28px", fontWeight: 700, color: "var(--accent)", transition: "color 150ms ease-out" }}>
                ₹{displayPrice.toLocaleString("en-IN")}
              </span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "var(--muted)" }}>per scoop · 120ml</span>
            </div>

            {/* Trust row */}
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "13px", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>
              <span>⭐ 4.9 / 5</span>
              <span>·</span>
              <span>12,000+ happy customers</span>
              <span>·</span>
              <span>Free shipping over ₹999</span>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", background: "#E8E2DA" }} />

            {/* Flavour Selection */}
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "#6B6B6B", marginBottom: "12px" }}>
                Choose Flavour
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {flavours.map(f => (
                  <button key={f} className="focus-ring" onClick={() => setSelectedFlavour(f)} style={{
                    height: "40px", padding: "0 20px", borderRadius: "9999px",
                    fontSize: "15px", fontWeight: 500, cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    backgroundColor: selectedFlavour === f ? "#9B8B6F" : "#F0EDE8",
                    color: selectedFlavour === f ? "white" : "#333333",
                    border: selectedFlavour === f ? "none" : "1px solid #E0DCD7",
                    transition: "background-color 150ms ease-out, color 150ms ease-out",
                  }}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "#6B6B6B", marginBottom: "12px" }}>
                Quantity
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "0", border: "1px solid #D4C5B0", borderRadius: "8px", width: "fit-content", overflow: "hidden" }}>
                <button className="focus-ring" onClick={() => setQuantity(q => Math.max(1, q - 1))} style={{
                  width: "44px", height: "44px", border: "none", background: "none", cursor: "pointer",
                  fontSize: "18px", color: "var(--text)", fontFamily: "'DM Sans', sans-serif",
                  transition: "background 150ms",
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#F0EDE8")}
                  onMouseLeave={e => (e.currentTarget.style.background = "none")}
                >−</button>
                <span style={{ width: "48px", textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 500, color: "var(--text)" }}>{quantity}</span>
                <button className="focus-ring" onClick={() => setQuantity(q => Math.min(10, q + 1))} style={{
                  width: "44px", height: "44px", border: "none", background: "none", cursor: "pointer",
                  fontSize: "18px", color: "var(--text)", fontFamily: "'DM Sans', sans-serif",
                  transition: "background 150ms",
                }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#F0EDE8")}
                  onMouseLeave={e => (e.currentTarget.style.background = "none")}
                >+</button>
              </div>
            </div>

            {/* CTAs */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <button
                className="focus-ring"
                onClick={handleAddToCart}
                style={{
                  height: "56px", width: "100%",
                  backgroundColor: addedState ? "#6B8A74" : "#9B8B6F",
                  color: "white", fontSize: "17px", fontWeight: 600,
                  border: "none", borderRadius: "4px", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  transform: addedState ? "scale(1.02)" : "scale(1)",
                  transition: "background-color 200ms ease, transform 200ms ease-in-out",
                }}
                onMouseEnter={e => { if (!addedState) e.currentTarget.style.transform = "scale(1.02)"; }}
                onMouseLeave={e => { if (!addedState) e.currentTarget.style.transform = "scale(1)"; }}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                {addedState ? "✓ Added to Cart" : "Add to Cart"}
              </button>
              <button
                className="focus-ring"
                onClick={handleBuyNow}
                style={{
                  height: "56px", width: "100%",
                  backgroundColor: "transparent", color: "var(--text)", fontSize: "17px", fontWeight: 600,
                  border: "2px solid var(--primary)", borderRadius: "4px", cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "background-color 200ms ease, color 200ms ease",
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = "var(--primary)"; e.currentTarget.style.color = "#FAF7F2"; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "var(--text)"; }}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
              >
                Buy Now
              </button>
            </div>

            {/* Product meta */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "20px", background: "#F0ECE6", borderRadius: "12px" }}>
              {[
                { icon: "🌿", label: "100% Natural", detail: "No artificial flavours or colours" },
                { icon: "🥛", label: "Whole Milk Base", detail: "From small-batch Indian dairy farms" },
                { icon: "📦", label: "Cold Chain Delivery", detail: "Arrives perfectly frozen" },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <span style={{ fontSize: "16px" }}>{item.icon}</span>
                  <div>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600, color: "var(--text)" }}>{item.label}</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#6B6B6B", marginLeft: "8px" }}>{item.detail}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* VISUAL FINGERPRINT: Circular ingredient spotlight with curved SVG text */}
      <section className="reveal" style={{ background: "#E6F0F2", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "'DM Sans', sans-serif" }}>What's Inside</span>
            <h2 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 3.5vw, 3rem)", letterSpacing: "-0.02em", color: "var(--text)", marginTop: "12px" }}>
              Pure ingredients, nothing else
            </h2>
          </div>
          {/* Circular components row */}
          <div style={{ display: "flex", justifyContent: "center", gap: "48px", flexWrap: "wrap", alignItems: "flex-start" }}>
            {[
              { img: "/product-1.jpg", label: "Iranian Pistachios", descriptor: "Hand-selected · Lightly Roasted" },
              { img: "/product-2.jpg", label: "Whole Milk Cream", descriptor: "Farm-fresh · Single Origin" },
              { img: "/product-3.jpg", label: "Cane Sugar", descriptor: "Unrefined · Naturally Sweet" },
              { img: "/product-4.jpg", label: "Sea Salt Finish", descriptor: "Himalayan · Mineral-rich" },
            ].map((item, idx) => (
              <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
                {/* Circular image with SVG curved text */}
                <div style={{ position: "relative", width: "180px", height: "180px" }}>
                  <div style={{
                    width: "180px", height: "180px", borderRadius: "50%", overflow: "hidden",
                    border: "3px solid rgba(155,139,111,0.3)",
                    transition: "transform 300ms ease, box-shadow 300ms ease",
                    boxShadow: "0 8px 24px rgba(155,139,111,0.2)",
                  }}
                    onMouseEnter={e => { const d = e.currentTarget as HTMLElement; d.style.transform = "scale(1.02)"; d.style.boxShadow = "0 16px 40px rgba(155,139,111,0.35)"; }}
                    onMouseLeave={e => { const d = e.currentTarget as HTMLElement; d.style.transform = "scale(1)"; d.style.boxShadow = "0 8px 24px rgba(155,139,111,0.2)"; }}
                  >
                    <img src={item.img} alt={item.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  {/* SVG curved text */}
                  <svg style={{ position: "absolute", top: 0, left: 0, width: "180px", height: "180px", pointerEvents: "none" }} viewBox="0 0 180 180">
                    <defs>
                      <path id={`curve-${idx}`} d={`M 15,90 A 75,75 0 1,1 165,90`} fill="none" />
                    </defs>
                    <text fontFamily="DM Sans, sans-serif" fontSize="10" fontWeight="500" fill="#9B8B6F" letterSpacing="2">
                      <textPath href={`#curve-${idx}`} startOffset="15%">{item.descriptor.toUpperCase()}</textPath>
                    </text>
                  </svg>
                </div>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600, color: "var(--text)" }}>{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INGREDIENT TRANSPARENCY */}
      <section className="reveal" style={{ background: "#FDFBF8", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
          <div style={{ overflow: "hidden", borderRadius: "16px", background: "var(--surface)" }}>
            <img
              src="/product-1.jpg"
              alt="Fresh pistachios macro close-up for Pale ice cream"
              style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "'DM Sans', sans-serif" }}>Our Process</span>
            <h2 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 3vw, 2.5rem)", letterSpacing: "-0.02em", lineHeight: 1.1, color: "var(--text)" }}>
              Slow-churned over 48 hours. Never rushed.
            </h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.7, color: "#4A4A4A", maxWidth: "44ch" }}>
              Every batch of Pale pistachio begins with pistachios sourced directly from family-run farms in Iran. We blanch them gently, never roast at high heat, to preserve that delicate, pale green hue and subtle sweetness.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.7, color: "#4A4A4A", maxWidth: "44ch" }}>
              Our base is churned slowly in small 8-litre batches at temperatures that honour the fat crystals — resulting in that impossibly silky texture. No stabilisers, no gums. Just time, temperature, and intention.
            </p>
            <div style={{ display: "flex", gap: "32px", paddingTop: "8px" }}>
              {[["8L", "Batch size"], ["48h", "Slow churn"], ["3", "Ingredients"]].map(([val, label]) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "28px", fontWeight: 700, color: "var(--accent)" }}>{val}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "var(--muted)" }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reveal" style={{ background: "#F8F8F8", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "48px" }}>
            <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "'DM Sans', sans-serif" }}>Reviews</span>
            <h2 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 3vw, 2.5rem)", letterSpacing: "-0.02em", color: "var(--text)", marginTop: "8px" }}>
              What our customers say
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
            {[
              { name: "Priya M.", date: "March 2025", stars: 5, text: "The pistachio flavour is absolutely sublime. Not overly sweet — it tastes like real pistachios, pale and delicate. The ceramic bowl it came in made it feel like a proper luxury experience." },
              { name: "Arjun K.", date: "February 2025", stars: 5, text: "I've tried every premium ice cream brand and nothing comes close to Pale. The texture is like nothing I've had — it melts on the tongue rather than in the bowl. Worth every rupee." },
              { name: "Shreya N.", date: "January 2025", stars: 5, text: "Ordered for a dinner party and every single guest asked where I got it. The presentation, the taste, the quality — it genuinely feels like something from a Michelin-starred restaurant." },
              { name: "Ravi D.", date: "December 2024", stars: 5, text: "Cold chain delivery was perfect. Arrived in pristine condition. The chopped pistachios on top add such a lovely textural contrast. This is my new weekly ritual." },
            ].map((r, idx) => (
              <div key={idx} className="card-hover" style={{
                background: "white", borderRadius: "8px", padding: "40px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "20px", fontStyle: "italic", lineHeight: 1.6, color: "#333333" }}>
                  "{r.text}"
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px" }}>
                  <div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", fontWeight: 600, color: "#6B6B6B" }}>{r.name}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "var(--muted)", marginTop: "2px" }}>{r.date}</p>
                  </div>
                  <div style={{ display: "flex", gap: "2px" }}>
                    {Array(r.stars).fill(0).map((_, s) => (
                      <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="#9B8B6F"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="reveal" style={{ background: "var(--bg)", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "48px" }}>
            <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "'DM Sans', sans-serif" }}>Discover More</span>
            <h2 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "clamp(1.8rem, 3vw, 2.5rem)", letterSpacing: "-0.02em", color: "var(--text)", marginTop: "8px" }}>
              Other flavours you'll love
            </h2>
          </div>
          <div className="related-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }}>
            {products.filter(p => p.img !== displayImg).slice(0, 3).map(p => (
              <article key={p.id} className="card-hover" style={{
                background: "white", borderRadius: "8px", overflow: "hidden", cursor: "pointer",
              }}
                onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`)}>
                <div style={{ overflow: "hidden" }}>
                  <img
                    src={p.img} alt={p.name}
                    style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", transition: "transform 0.4s ease" }}
                    onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div style={{ padding: "16px" }}>
                  <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 600, color: "var(--text)", textAlign: "center", letterSpacing: "-0.01em" }}>
                    {p.name.split(' ').slice(0, 3).map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 500, color: "var(--accent)", textAlign: "center", marginTop: "4px" }}>
                    ₹{(p.price > 0 ? p.price : 599).toLocaleString("en-IN")}
                  </p>
                  <div style={{ display: "flex", justifyContent: "center", marginTop: "16px" }}>
                    <button className="focus-ring" style={{
                      height: "40px", padding: "0 24px",
                      border: "1px solid #9B8B6F", color: "#9B8B6F", background: "transparent",
                      borderRadius: "4px", fontSize: "15px", fontWeight: 500,
                      fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
                      transition: "background-color 200ms ease, color 200ms ease",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#9B8B6F"; e.currentTarget.style.color = "white"; }}
                      onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#9B8B6F"; }}
                    >
                      View Flavour
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="reveal" style={{ background: "#E6F0F2", padding: "96px 48px" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--accent)", fontFamily: "'DM Sans', sans-serif" }}>Stay close</span>
          <h2 style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "28px", color: "var(--text)", marginTop: "12px" }}>
            New flavours drop every season
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.6, color: "#4A4A4A", marginTop: "16px" }}>
            Be the first to know about seasonal releases, limited editions, and behind-the-scenes from the kitchen.
          </p>
          {subscribed ? (
            <div style={{ marginTop: "32px", padding: "20px 32px", background: "white", borderRadius: "8px" }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 600, color: "var(--accent)" }}>Thank you for subscribing! ✓</p>
            </div>
          ) : (
            <form style={{ display: "flex", gap: "0", marginTop: "32px" }} onSubmit={(e) => { e.preventDefault(); setSubscribed(true); setEmail(""); }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                style={{
                  height: "52px", flex: 1, maxWidth: "320px",
                  border: "1px solid #CCCCCC", borderRight: "none",
                  borderRadius: "4px 0 0 4px", padding: "0 16px",
                  fontSize: "16px", fontFamily: "'DM Sans', sans-serif",
                  background: "white", color: "var(--text)", outline: "none",
                }}
              />
              <button type="submit" className="focus-ring" style={{
                height: "52px", padding: "0 24px",
                backgroundColor: "#9B8B6F", color: "white",
                border: "none", borderRadius: "0 4px 4px 0",
                fontSize: "16px", fontWeight: 600,
                fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
                transition: "background-color 200ms ease",
              }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#7A6E59")}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#9B8B6F")}
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#F9F8F6", padding: "64px 48px 0" }}>
        <div className="footer-grid" style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: "48px", paddingBottom: "64px" }}>
          {/* Col 1 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <button className="focus-ring" onClick={() => router.push('/')} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", width: "fit-content" }}>
              <svg width="120" height="40" viewBox="0 0 120 40" fill="none">
                <text x="0" y="32" fontFamily="Raleway, sans-serif" fontWeight="700" fontSize="34" fill="#1A1A1A" letterSpacing="-1">pale</text>
              </svg>
            </button>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#6B6B6B", lineHeight: 1.6, maxWidth: "28ch" }}>
              Crafted with care, savored with joy.
            </p>
            <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#6B6B6B", transition: "color 200ms ease" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#9B8B6F")}
                onMouseLeave={e => (e.currentTarget.style.color = "#6B6B6B")}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#6B6B6B", transition: "color 200ms ease" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#9B8B6F")}
                onMouseLeave={e => (e.currentTarget.style.color = "#6B6B6B")}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>
          {/* Col 2 */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "var(--text)", marginBottom: "16px" }}>Shop</p>
            {["Flavours", "Gift Cards", "Wholesale"].map(link => (
              <button key={link} className="focus-ring" onClick={() => router.push('/shop')} style={{
                display: "block", background: "none", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#4A4A4A",
                lineHeight: "2", padding: 0, transition: "color 200ms ease",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#9B8B6F")}
                onMouseLeave={e => (e.currentTarget.style.color = "#4A4A4A")}
              >{link}</button>
            ))}
          </div>
          {/* Col 3 */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "var(--text)", marginBottom: "16px" }}>Learn</p>
            {["Our Story", "Sourcing", "Press"].map(link => (
              <button key={link} className="focus-ring" onClick={() => router.push('/shop')} style={{
                display: "block", background: "none", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#4A4A4A",
                lineHeight: "2", padding: 0, transition: "color 200ms ease",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#9B8B6F")}
                onMouseLeave={e => (e.currentTarget.style.color = "#4A4A4A")}
              >{link}</button>
            ))}
          </div>
          {/* Col 4 */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", fontWeight: 600, color: "var(--text)", marginBottom: "16px" }}>Stay in the loop</p>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                height: "44px", width: "100%",
                border: "1px solid #CCCCCC", borderRadius: "4px",
                padding: "0 16px", fontSize: "15px",
                fontFamily: "'DM Sans', sans-serif", background: "white",
                color: "var(--text)", outline: "none",
              }}
            />
            <button className="focus-ring" style={{
              height: "44px", width: "100%", marginTop: "10px",
              backgroundColor: "#9B8B6F", color: "white",
              border: "none", borderRadius: "4px",
              fontSize: "16px", fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
              transition: "background-color 200ms ease",
            }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#7A6E59")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#9B8B6F")}
            >
              Subscribe
            </button>
          </div>
        </div>
        {/* Bottom strip */}
        <div style={{ borderTop: "1px solid #EEEEEE", padding: "24px 0", maxWidth: "1280px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6B6B6B" }}>
            © 2025 Pale · <button className="focus-ring" onClick={() => router.push('/')} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6B6B6B", padding: 0 }}>Privacy Policy</button> · <button className="focus-ring" onClick={() => router.push('/')} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6B6B6B", padding: 0 }}>Terms</button>
          </p>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {["Visa", "MC", "Amex", "UPI"].map(pm => (
              <div key={pm} style={{
                height: "28px", padding: "0 10px",
                border: "1px solid #DDDDDD", borderRadius: "4px",
                display: "flex", alignItems: "center",
                fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
                fontWeight: 600, color: "#999999", background: "white",
              }}>{pm}</div>
            ))}
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div
          onClick={closeLightbox}
          style={{
            position: "fixed", inset: 0, zIndex: 300,
            backgroundColor: "rgba(0,0,0,0.92)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <button
            className="focus-ring"
            onClick={closeLightbox}
            style={{ position: "absolute", top: "24px", right: "24px", background: "none", border: "none", cursor: "pointer", color: "white", zIndex: 310 }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          <button
            className="focus-ring"
            onClick={(e) => { e.stopPropagation(); prevLightbox(); }}
            style={{ position: "absolute", left: "24px", background: "none", border: "none", cursor: "pointer", color: "white", zIndex: 310 }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <img
            src={thumbImages[lightboxIdx]}
            alt={`Product view ${lightboxIdx + 1}`}
            onClick={e => e.stopPropagation()}
            style={{ maxHeight: "85vh", maxWidth: "70vw", objectFit: "contain", borderRadius: "8px" }}
          />
          <button
            className="focus-ring"
            onClick={(e) => { e.stopPropagation(); nextLightbox(); }}
            style={{ position: "absolute", right: "24px", background: "none", border: "none", cursor: "pointer", color: "white", zIndex: 310 }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      )}

      {/* TOAST */}
      <div style={{
        position: "fixed", bottom: "100px", left: "50%", transform: `translateX(-50%) translateY(${showToast ? "0" : "20px"})`,
        opacity: showToast ? 1 : 0, transition: "opacity 300ms ease, transform 300ms ease",
        zIndex: 150, background: "var(--primary)", color: "white",
        padding: "14px 28px", borderRadius: "8px",
        fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 500,
        boxShadow: "0 8px 32px rgba(26,26,26,0.3)",
        pointerEvents: "none",
      }}>
        Item added to cart ✓
      </div>

      {/* STICKY MOBILE BOTTOM BAR */}
      <div className="show-mobile" style={{
        position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 90,
        background: "white", borderTop: "1px solid #EEEEEE",
        padding: "16px 24px", display: "flex", alignItems: "center", gap: "16px",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.08)",
      }}>
        <div style={{ flex: 1 }}>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "20px", fontWeight: 700, color: "var(--accent)" }}>₹{displayPrice.toLocaleString("en-IN")}</span>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "var(--muted)", marginTop: "2px" }}>{displayName.split(' ').slice(0, 2).join(' ')}</p>
        </div>
        <button
          className="focus-ring"
          onClick={handleAddToCart}
          style={{
            flex: 2, height: "52px",
            backgroundColor: addedState ? "#6B8A74" : "#9B8B6F",
            color: "white", fontSize: "16px", fontWeight: 600,
            border: "none", borderRadius: "4px", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            transition: "background-color 200ms ease",
          }}
        >
          {addedState ? "✓ Added" : "Add to Cart"}
        </button>
      </div>

    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--bg)" }} />}>
      <ProductContent />
    </Suspense>
  );
}