"use client";
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "../components/CartContext"

const products = [
  { id: 1, img: "/product-1.jpg", name: "scoop pale pistachio", description: "A scoop of pale pistachio green ice cream, topped with chopped pistachios, in a light teal ceramic bowl.", price: 399 },
  { id: 2, img: "/product-2.jpg", name: "Six bright yellow", description: "Six bright yellow ice cream scoops with orange pieces in a shallow, rustic beige ceramic bowl.", price: 30 },
  { id: 3, img: "/product-3.jpg", name: "cream-colored ceramic bowl", description: "A cream-colored ceramic bowl holds multiple scoops of rich brown chocolate ice cream.", price: 40 },
  { id: 4, img: "/product-4.jpg", name: "chunky white ceramic", description: "A chunky white ceramic footed bowl with a navy blue scroll pattern, holding scoops of pale vanilla bean ice cream.", price: 50 },
]

const formatPrice = (p: number) => `₹${p.toLocaleString("en-IN")}`

const testimonials = [
  { quote: "Every spoonful feels like a quiet afternoon. The pistachio is unlike anything I've had — pale, delicate, and utterly perfect.", author: "Ananya S., Mumbai" },
  { quote: "Pale has redefined what artisanal ice cream means to me. The ceramicware presentation alone makes it feel like a gift.", author: "Rohan M., Bengaluru" },
  { quote: "I ordered a box for my mother's birthday. She said it was the most thoughtful thing she'd received in years.", author: "Priya K., Delhi" },
  { quote: "The six-scoop mango orange bowl is summer in a dish. Clean ingredients, honest flavour — absolutely brilliant.", author: "Vikram T., Pune" },
]

export default function HomePage() {
  const router = useRouter()
  const { addItem, items } = useCart()
  const cartCount = items.reduce((s: number, i: any) => s + i.quantity, 0)

  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [testimonialIdx, setTestimonialIdx] = useState(0)
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const [addedId, setAddedId] = useState<number | null>(null)

  useEffect(() => {
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,700&family=DM+Sans:wght@400;500;600&display=swap"
    document.head.appendChild(link)

    const root = document.documentElement
    root.style.setProperty("--bg", "#FAF7F2")
    root.style.setProperty("--surface", "#D4C5B0")
    root.style.setProperty("--primary", "#1A1A1A")
    root.style.setProperty("--accent", "#9B8B6F")
    root.style.setProperty("--text", "#1A1A1A")
    root.style.setProperty("--muted", "#C9B8A3")

    const onScroll = () => setNavScrolled(window.scrollY > 80)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleAddToCart = (p: typeof products[0]) => {
    addItem({ id: String(p.id), name: p.name, price: p.price, quantity: 1, image: p.img })
    setAddedId(p.id)
    setTimeout(() => setAddedId(null), 1500)
  }

  const prevTestimonial = () => setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
  const nextTestimonial = () => setTestimonialIdx((i) => (i + 1) % testimonials.length)

  const flavourProducts = [products[0], products[2], products[3]]

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "var(--bg)", color: "var(--text)", overflowX: "hidden" }}>
      <style>{`
        :root { --bg:#FAF7F2; --surface:#D4C5B0; --primary:#1A1A1A; --accent:#9B8B6F; --text:#1A1A1A; --muted:#C9B8A3; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.55s ease-out, transform 0.55s ease-out; }
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
        .reveal-d1 { transition-delay: 0.08s; }
        .reveal-d2 { transition-delay: 0.16s; }
        .reveal-d3 { transition-delay: 0.24s; }
        button:focus-visible, a:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-img-col { display: none !important; }
          .seasonal-grid { grid-template-columns: 1fr !important; }
          .flavours-grid { grid-template-columns: 1fr 1fr !important; }
          .process-grid { grid-template-columns: 1fr !important; }
          .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .circular-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .flavours-grid { grid-template-columns: 1fr !important; }
          .circular-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: navScrolled ? "#fff" : "transparent",
        borderBottom: navScrolled ? "1px solid #EEEEEE" : "none",
        transition: "background 200ms ease-in-out, border-bottom 200ms ease-in-out",
        padding: "0 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px",
      }}>
        {/* Logo */}
        <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke={navScrolled ? "#1A1A1A" : "#FAF7F2"} strokeWidth="1.5" fill="none"/>
            <ellipse cx="16" cy="14" rx="7" ry="7" fill={navScrolled ? "#9B8B6F" : "#FAF7F2"} opacity="0.8"/>
          </svg>
          <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "22px", letterSpacing: "-0.02em", color: navScrolled ? "#1A1A1A" : "#FAF7F2" }}>Pale</span>
        </button>

        {/* Desktop nav links */}
        <div style={{ display: "flex", gap: "40px", alignItems: "center" }} className="desktop-nav">
          {[
            { label: "Flavours", action: () => router.push("/shop") },
            { label: "Seasonal", action: () => document.getElementById("seasonal")?.scrollIntoView({ behavior: "smooth" }) },
            { label: "Our Story", action: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
            { label: "Gifts", action: () => router.push("/shop") },
          ].map((link) => (
            <button key={link.label} onClick={link.action} style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 500,
              letterSpacing: "0.01em", color: navScrolled ? "#1A1A1A" : "#FAF7F2",
              transition: "color 200ms ease", textDecoration: "none",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#9B8B6F")}
              onMouseLeave={(e) => (e.currentTarget.style.color = navScrolled ? "#1A1A1A" : "#FAF7F2")}
            >{link.label}</button>
          ))}
        </div>

        {/* Cart */}
        <button onClick={() => router.push("/checkout")} style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: "4px" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={navScrolled ? "#1A1A1A" : "#FAF7F2"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {cartCount > 0 && (
            <span style={{
              position: "absolute", top: "-4px", right: "-4px",
              background: "#D32F2F", color: "#fff",
              fontSize: "10px", fontWeight: 700,
              width: "18px", height: "18px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{cartCount}</span>
          )}
        </button>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileNavOpen(true)} style={{
          display: "none", background: "none", border: "none", cursor: "pointer",
          flexDirection: "column", gap: "5px", padding: "4px",
        }} className="hamburger-btn" aria-label="Open menu">
          <span style={{ display: "block", width: "20px", height: "2px", background: navScrolled ? "#1A1A1A" : "#FAF7F2", borderRadius: "2px" }}/>
          <span style={{ display: "block", width: "20px", height: "2px", background: navScrolled ? "#1A1A1A" : "#FAF7F2", borderRadius: "2px" }}/>
          <span style={{ display: "block", width: "20px", height: "2px", background: navScrolled ? "#1A1A1A" : "#FAF7F2", borderRadius: "2px" }}/>
        </button>
      </nav>

      {/* Mobile nav overlay */}
      {mobileNavOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "#fff",
          display: "flex", flexDirection: "column",
          padding: "32px",
          animation: "slideIn 300ms ease-out",
        }}>
          <style>{`@keyframes slideIn { from { transform: translateX(-100%); } to { transform: translateX(0); } }`}</style>
          <button onClick={() => setMobileNavOpen(false)} style={{ alignSelf: "flex-end", background: "none", border: "none", cursor: "pointer", marginBottom: "48px" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="3" x2="17" y2="17"/><line x1="17" y1="3" x2="3" y2="17"/>
            </svg>
          </button>
          {[
            { label: "Flavours", action: () => { router.push("/shop"); setMobileNavOpen(false) } },
            { label: "Seasonal", action: () => { setMobileNavOpen(false); setTimeout(() => document.getElementById("seasonal")?.scrollIntoView({ behavior: "smooth" }), 300) } },
            { label: "Our Story", action: () => { setMobileNavOpen(false); setTimeout(() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }), 300) } },
            { label: "Gifts", action: () => { router.push("/shop"); setMobileNavOpen(false) } },
          ].map((link) => (
            <button key={link.label} onClick={link.action} style={{
              background: "none", border: "none", cursor: "pointer", textAlign: "left",
              fontFamily: "'Raleway', sans-serif", fontSize: "28px", fontWeight: 600,
              color: "#1A1A1A", padding: "12px 0",
              borderBottom: "1px solid #F0EDE8",
            }}>{link.label}</button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section style={{ background: "var(--primary)", minHeight: "100vh", display: "flex", alignItems: "stretch" }}>
        <div className="hero-grid" style={{
          maxWidth: "1400px", width: "100%", margin: "0 auto",
          display: "grid", gridTemplateColumns: "55fr 45fr",
          alignItems: "center", minHeight: "100vh",
        }}>
          {/* Left */}
          <div style={{ padding: "120px 64px 96px", display: "flex", flexDirection: "column", gap: "28px" }}>
            <span style={{
              fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em",
              fontWeight: 600, color: "var(--surface)", fontFamily: "'DM Sans', sans-serif",
            }}>Artisanal · Made in India · Small-Batch Frozen</span>

            <h1 style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(3rem, 6.5vw, 5.2rem)",
              fontWeight: 700, fontStyle: "italic",
              lineHeight: 1.05, letterSpacing: "-0.03em",
              color: "#FAF7F2",
            }}>
              Still moments,<br />beautiful flavours
            </h1>

            <p style={{
              fontSize: "1.125rem", lineHeight: 1.7, maxWidth: "420px",
              color: "var(--muted)", fontFamily: "'DM Sans', sans-serif",
            }}>
              Each scoop is a pause. Pale ice creams are crafted from honest ingredients, served in hand-thrown ceramic bowls, and designed to be savoured slowly.
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
              <button
                onClick={() => router.push("/shop")}
                style={{
                  height: "56px", minWidth: "200px", padding: "0 32px",
                  borderRadius: "4px", border: "none", cursor: "pointer",
                  background: "var(--accent)", color: "#fff",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "17px", fontWeight: 600,
                  boxShadow: "0 10px 30px -8px #9B8B6F80",
                  transition: "transform 150ms ease, box-shadow 150ms ease",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 14px 36px -8px #9B8B6F99" }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 10px 30px -8px #9B8B6F80" }}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >Explore Flavours</button>
            </div>

            <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "0.875rem", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>
              <span>⭐ 4.9 / 5</span>
              <span>12,000+ happy customers</span>
              <span>Free shipping over ₹799</span>
              <span>Made in India</span>
            </div>
          </div>

          {/* Right — product image bleed */}
          <div className="hero-img-col" style={{ height: "100%", minHeight: "100vh", overflow: "hidden" }}>
            <img
              src="/product-1.jpg"
              alt="Pale pistachio ice cream scoop in a light teal ceramic bowl"
              style={{
                width: "100%", height: "100%", objectFit: "cover", objectPosition: "center",
                filter: "drop-shadow(0px 10px 40px rgba(0,0,0,0.08))",
                transition: "transform 700ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>
      </section>

      {/* VISUAL FINGERPRINT — Circular ingredient spotlight */}
      <section style={{ background: "#E6F0F2", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "64px" }}>
            <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>Our Character</span>
            <h2 style={{
              fontFamily: "'Raleway', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 700, fontStyle: "italic", letterSpacing: "-0.02em",
              color: "var(--text)", marginTop: "12px",
            }}>Flavours that whisper</h2>
          </div>

          <div className="circular-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "40px", alignItems: "start" }}>
            {products.map((p, i) => {
              const price = p.price === 0 ? 399 : p.price
              const uniqueId = `curve-${p.id}`
              const circleR = 90
              const circleCx = 100
              const circleCy = 100
              const labels = ["Pistachio", "Mango Orange", "Chocolate", "Vanilla Bean"]
              return (
                <div key={p.id} className={`reveal reveal-d${(i % 3) + 1}`} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0" }}>
                  {/* Circular image with curved text */}
                  <div
                    style={{ position: "relative", width: "200px", height: "200px", cursor: "pointer" }}
                    onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${price}&img=${encodeURIComponent(p.img)}`)}
                  >
                    <div style={{
                      width: "200px", height: "200px", borderRadius: "50%",
                      overflow: "hidden", border: "3px solid #D4C5B0",
                      transition: "transform 300ms ease, box-shadow 300ms ease",
                      boxShadow: "0 8px 24px rgba(155,139,111,0.18)",
                    }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1.02)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(155,139,111,0.28)" }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(155,139,111,0.18)" }}
                    >
                      <img
                        src={p.img}
                        alt={p.description}
                        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", transition: "transform 600ms ease" }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                    </div>
                    {/* SVG curved text below circle */}
                    <svg
                      width="200" height="56"
                      viewBox="0 0 200 56"
                      style={{ position: "absolute", bottom: "-40px", left: "0", overflow: "visible", pointerEvents: "none" }}
                    >
                      <defs>
                        <path id={uniqueId} d={`M 10,28 A 90,90 0 0,0 190,28`}/>
                      </defs>
                      <text fontSize="13" fontFamily="'DM Sans', sans-serif" fontWeight="500" letterSpacing="0.04em" fill="var(--accent)">
                        <textPath href={`#${uniqueId}`} startOffset="50%" textAnchor="middle">{labels[i]}</textPath>
                      </text>
                    </svg>
                  </div>

                  {/* Card content below */}
                  <div style={{ marginTop: "52px", textAlign: "center" }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600, color: "var(--text)", letterSpacing: "-0.01em" }}>{labels[i]}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "var(--accent)", fontWeight: 500, marginTop: "4px" }}>{formatPrice(price)}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SEASONAL COLLECTION HIGHLIGHT */}
      <section id="seasonal" style={{ background: "var(--bg)", overflow: "hidden" }}>
        <div className="seasonal-grid" style={{ display: "grid", gridTemplateColumns: "60fr 40fr", minHeight: "540px" }}>
          {/* Left — lifestyle image 60% */}
          <div style={{ overflow: "hidden", position: "relative" }}>
            <img
              src="/product-2.jpg"
              alt="Six bright yellow mango ice cream scoops with orange pieces in a rustic beige ceramic bowl"
              style={{
                width: "100%", height: "100%", objectFit: "cover", objectPosition: "center",
                minHeight: "540px",
                transition: "transform 280ms ease-out",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
          {/* Right — text 40% */}
          <div className="reveal" style={{
            background: "#F9F8F6", display: "flex", flexDirection: "column",
            justifyContent: "center", padding: "64px 56px",
          }}>
            <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", marginBottom: "16px" }}>Now in Season</span>
            <h2 style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: "clamp(2.5rem, 4.5vw, 4rem)",
              fontWeight: 700, fontStyle: "italic",
              letterSpacing: "-0.02em", color: "#1A1A1A", lineHeight: 1.1,
              marginBottom: "24px",
            }}>Summer's<br />brightest bowl</h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "16px",
              lineHeight: 1.6, color: "#4A4A4A", maxWidth: "45ch",
              marginBottom: "36px",
            }}>
              Six scoops of our citrus mango — vivid, sunlit, impossibly fresh. Finished with hand-cut orange pieces in a hand-thrown rustic beige bowl. Only available while the season lasts.
            </p>
            <button
              onClick={() => router.push("/shop")}
              style={{
                alignSelf: "flex-start", height: "52px", padding: "0 28px",
                borderRadius: "4px", border: "none", cursor: "pointer",
                background: "var(--accent)", color: "#fff",
                fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600,
                transition: "transform 150ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            >Discover Seasonal</button>
          </div>
        </div>
      </section>

      {/* OUR SIGNATURE FLAVOURS */}
      <section style={{ background: "#fff", padding: "96px 48px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: "56px" }}>
            <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>The Collection</span>
            <h2 style={{
              fontFamily: "'Raleway', sans-serif", fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 700, fontStyle: "italic", letterSpacing: "-0.02em",
              color: "var(--text)", marginTop: "12px",
            }}>Our Signature Flavours</h2>
          </div>

          <div className="flavours-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {flavourProducts.map((p, i) => {
              const price = p.price === 0 ? 399 : p.price
              const descriptors = ["Creamy & Pale", "Rich & Velvety", "Floral & Classic"]
              return (
                <div
                  key={p.id}
                  className={`reveal reveal-d${i + 1}`}
                  style={{
                    background: "#fff", borderRadius: "8px", overflow: "hidden",
                    boxShadow: "0 2px 12px rgba(26,26,26,0.06)",
                    transition: "transform 280ms cubic-bezier(0.4,0,0.2,1), box-shadow 280ms cubic-bezier(0.4,0,0.2,1)",
                    cursor: "pointer",
                  }}
                  onClick={() => router.push(`/product?name=${encodeURIComponent(p.name)}&price=${price}&img=${encodeURIComponent(p.img)}`)}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(26,26,26,0.12)" }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 12px rgba(26,26,26,0.06)" }}
                >
                  {/* 1:1 square image */}
                  <div style={{ width: "100%", aspectRatio: "1/1", overflow: "hidden", background: "#FAF7F2" }}>
                    <img
                      src={p.img}
                      alt={p.description}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", transition: "transform 400ms ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                  </div>
                  <div style={{ padding: "16px 16px 0", textAlign: "center" }}>
                    <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "18px", fontWeight: 600, letterSpacing: "-0.01em", color: "#1A1A1A" }}>{p.name}</h3>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6B6B6B", marginTop: "4px" }}>{descriptors[i]}</p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 500, color: "#6B6B6B", marginTop: "6px" }}>{formatPrice(price)}</p>
                  </div>
                  <div style={{ padding: "16px", paddingBottom: "16px", display: "flex", justifyContent: "center", marginTop: "12px" }}>
                    <button
                      onClick={(e) => { e.stopPropagation(); router.push(`/product?name=${encodeURIComponent(p.name)}&price=${price}&img=${encodeURIComponent(p.img)}`) }}
                      style={{
                        height: "40px", width: "80%", maxWidth: "180px",
                        border: "1px solid var(--accent)", color: "var(--accent)",
                        borderRadius: "4px", background: "transparent",
                        fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 500,
                        cursor: "pointer", transition: "background 200ms ease, color 200ms ease",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "#fff" }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--accent)" }}
                    >View Flavour</button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* INGREDIENT TRANSPARENCY / OUR PROCESS */}
      <section id="process" style={{ background: "#FDFBF8", padding: "96px 48px" }}>
        <div className="process-grid" style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          {/* Left image */}
          <div className="reveal" style={{ overflow: "hidden", borderRadius: "16px" }}>
            <img
              src="/product-1.jpg"
              alt="Macro close-up of chopped pistachios, the key ingredient in Pale's signature flavour"
              style={{
                width: "100%", aspectRatio: "16/9", objectFit: "cover", objectPosition: "center",
                borderRadius: "16px",
                transition: "transform 600ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
          {/* Right text */}
          <div className="reveal reveal-d1" style={{ padding: "48px 0" }}>
            <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", marginBottom: "16px", display: "block" }}>The Process</span>
            <h2 style={{
              fontFamily: "'Raleway', sans-serif", fontSize: "28px", fontWeight: 700,
              color: "#1A1A1A", marginBottom: "24px", letterSpacing: "-0.01em",
            }}>Honest ingredients.<br />Nothing to hide.</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.7, color: "#4A4A4A", marginBottom: "20px" }}>
              Every pale begins with sourcing. Our pistachios come from single-origin farms in Anatolia — selected for their pale green colour and delicate flavour that sets them apart from standard crop.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.7, color: "#4A4A4A", marginBottom: "20px" }}>
              We use no artificial flavourings, no stabilisers, no shortcuts. Small-batch churning means every batch can be tasted, adjusted, and approved before it leaves our kitchen.
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.7, color: "#4A4A4A" }}>
              The ceramic bowls are hand-thrown in Jaipur — each one slightly different, like the ice cream inside them.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED EDITORIAL / PAIRINGS */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: "520px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img
          src="/product-2.jpg"
          alt="Hands holding a rustic ceramic bowl of mango ice cream near a warm diffused window"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.5) 100%)",
        }}/>
        <div className="reveal" style={{
          position: "relative", zIndex: 2,
          maxWidth: "760px", padding: "48px",
          background: "rgba(255,255,255,0.92)", borderRadius: "8px",
          margin: "96px 24px",
          textAlign: "center",
        }}>
          <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>Savour Guide</span>
          <h2 style={{
            fontFamily: "'Raleway', sans-serif",
            fontSize: "clamp(2rem, 3.5vw, 3.5rem)",
            fontWeight: 700, fontStyle: "italic",
            color: "#1A1A1A", lineHeight: 1.1,
            letterSpacing: "-0.02em", marginTop: "16px", marginBottom: "24px",
          }}>The art of the pairing</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.65, color: "#4A4A4A", maxWidth: "560px", margin: "0 auto 32px" }}>
            Our pistachio pairs beautifully with a single pour of rose water honey. The mango orange sings alongside hand-pulled jasmine tea. Every bowl is a quiet ceremony — we've written a small guide to help you find yours.
          </p>
          <button
            onClick={() => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" })}
            style={{
              height: "44px", padding: "0 28px",
              border: "1px solid #1A1A1A", borderRadius: "4px",
              background: "transparent", color: "#1A1A1A",
              fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 500,
              cursor: "pointer", transition: "background 200ms ease, color 200ms ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#1A1A1A"; e.currentTarget.style.color = "#fff" }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1A1A1A" }}
          >Read the Story</button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#F8F8F8", padding: "96px 48px", position: "relative" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "56px" }}>
            <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>Kind Words</span>
            <h2 style={{
              fontFamily: "'Raleway', sans-serif", fontSize: "clamp(2rem, 3vw, 2.8rem)",
              fontWeight: 700, fontStyle: "italic", letterSpacing: "-0.02em",
              color: "var(--text)", marginTop: "12px",
            }}>What our customers say</h2>
          </div>

          <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Prev arrow */}
            <button
              onClick={prevTestimonial}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", flexShrink: 0 }}
              aria-label="Previous testimonial"
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#999" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 8 12 16 20 24"/>
              </svg>
            </button>

            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ display: "flex", gap: "24px", transition: "all 300ms ease" }}>
                {[testimonials[testimonialIdx], testimonials[(testimonialIdx + 1) % testimonials.length]].map((t, i) => (
                  <div key={i} style={{
                    flex: "1 1 48%", minWidth: 0,
                    background: "#fff", borderRadius: "8px",
                    padding: "40px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                  }}>
                    <p style={{
                      fontFamily: "'Raleway', sans-serif", fontSize: "19px",
                      fontStyle: "italic", lineHeight: 1.6, color: "#333",
                    }}>"{t.quote}"</p>
                    <p style={{
                      fontFamily: "'DM Sans', sans-serif", fontSize: "14px",
                      fontWeight: 600, color: "#6B6B6B", marginTop: "16px",
                    }}>— {t.author}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Next arrow */}
            <button
              onClick={nextTestimonial}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", flexShrink: 0 }}
              aria-label="Next testimonial"
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#999" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="12 8 20 16 12 24"/>
              </svg>
            </button>
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "32px" }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setTestimonialIdx(i)}
                style={{
                  width: "8px", height: "8px", borderRadius: "50%", border: "none", cursor: "pointer",
                  background: i === testimonialIdx ? "var(--accent)" : "#D4C5B0",
                  transition: "background 200ms ease",
                }}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section style={{ background: "#E6F0F2", padding: "96px 48px" }}>
        <div className="reveal" style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
          <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, color: "var(--muted)", fontFamily: "'DM Sans', sans-serif" }}>Stay Close</span>
          <h2 style={{
            fontFamily: "'Raleway', sans-serif", fontSize: "28px", fontWeight: 700,
            fontStyle: "italic", color: "#1A1A1A", marginTop: "12px",
          }}>New flavours. Quiet notes.<br />Occasional joy.</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "16px", lineHeight: 1.6, color: "#4A4A4A", marginTop: "16px" }}>
            Join the Pale circle. We write when there's something worth saying — seasonal arrivals, pairing guides, and the occasional behind-the-bowl story.
          </p>

          {subscribed ? (
            <div style={{
              marginTop: "32px", padding: "20px 32px",
              background: "#fff", borderRadius: "8px",
              fontFamily: "'Raleway', sans-serif", fontSize: "18px",
              fontStyle: "italic", color: "var(--accent)",
            }}>Thank you for subscribing.</div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) { setSubscribed(true); setEmail("") } }}
              style={{ marginTop: "32px", display: "flex", justifyContent: "center", gap: "0", maxWidth: "460px", margin: "32px auto 0" }}
            >
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                style={{
                  height: "52px", flex: "1 1 auto",
                  border: "1px solid #CCCCCC", borderRight: "none",
                  borderRadius: "4px 0 0 4px", padding: "0 16px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "16px",
                  outline: "none", background: "#fff", color: "#1A1A1A",
                }}
              />
              <button
                type="submit"
                style={{
                  height: "52px", padding: "0 24px",
                  background: "var(--accent)", color: "#fff",
                  border: "none", borderRadius: "0 4px 4px 0",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "16px", fontWeight: 600,
                  cursor: "pointer", whiteSpace: "nowrap",
                  transition: "transform 150ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >Subscribe</button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#F9F8F6", borderTop: "1px solid #EEEEEE", padding: "72px 48px 0" }}>
        <div className="footer-grid" style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1.4fr", gap: "48px", paddingBottom: "64px" }}>
          {/* Col 1 Brand */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" stroke="#1A1A1A" strokeWidth="1.5" fill="none"/>
                <ellipse cx="16" cy="14" rx="7" ry="7" fill="#9B8B6F" opacity="0.8"/>
              </svg>
              <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "22px", letterSpacing: "-0.02em", color: "#1A1A1A" }}>Pale</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", lineHeight: 1.6, color: "#6B6B6B", maxWidth: "200px" }}>Crafted with care, savoured with joy.</p>
            <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{ color: "#6B6B6B", transition: "color 200ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B6B")}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" style={{ color: "#6B6B6B", transition: "color 200ms ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B6B")}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 Shop */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "#1A1A1A", marginBottom: "20px" }}>Shop</p>
            {[
              { label: "Flavours", action: () => router.push("/shop") },
              { label: "Gift Cards", action: () => router.push("/shop") },
              { label: "Wholesale", action: () => router.push("/shop") },
            ].map((l) => (
              <button key={l.label} onClick={l.action} style={{
                display: "block", background: "none", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#4A4A4A",
                lineHeight: 2, textAlign: "left", padding: 0, transition: "color 200ms ease",
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A4A")}
              >{l.label}</button>
            ))}
          </div>

          {/* Col 3 Learn */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, color: "#1A1A1A", marginBottom: "20px" }}>Learn</p>
            {[
              { label: "Our Story", action: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "Sourcing", action: () => document.getElementById("process")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "Press", action: () => router.push("/shop") },
            ].map((l) => (
              <button key={l.label} onClick={l.action} style={{
                display: "block", background: "none", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#4A4A4A",
                lineHeight: 2, textAlign: "left", padding: 0, transition: "color 200ms ease",
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A4A")}
              >{l.label}</button>
            ))}
          </div>

          {/* Col 4 Newsletter */}
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", fontWeight: 600, color: "#1A1A1A", marginBottom: "0" }}>Stay in the loop</p>
            <input
              type="email"
              placeholder="Your email"
              style={{
                height: "44px", width: "100%", border: "1px solid #CCCCCC",
                borderRadius: "4px", padding: "0 16px",
                fontFamily: "'DM Sans', sans-serif", fontSize: "15px",
                marginTop: "16px", outline: "none", background: "#fff",
              }}
            />
            <button
              style={{
                height: "44px", width: "100%", marginTop: "10px",
                background: "var(--accent)", color: "#fff", border: "none",
                borderRadius: "4px", fontFamily: "'DM Sans', sans-serif",
                fontSize: "16px", fontWeight: 600, cursor: "pointer",
                transition: "transform 150ms ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >Subscribe</button>
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{
          borderTop: "1px solid #EEEEEE", padding: "24px 0",
          maxWidth: "1200px", margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px",
        }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6B6B6B" }}>
            © 2025 Pale · {" "}
            <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6B6B6B", textDecoration: "underline" }}>Privacy Policy</button>
            {" "}·{" "}
            <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#6B6B6B", textDecoration: "underline" }}>Terms</button>
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {["Visa", "MC", "Amex", "UPI"].map((card) => (
              <span key={card} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
                fontWeight: 600, color: "#aaa",
                border: "1px solid #ddd", borderRadius: "3px",
                padding: "3px 8px", background: "#fff",
              }}>{card}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}