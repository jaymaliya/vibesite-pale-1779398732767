"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, useRef } from "react";
import { useCart } from "../../components/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items = [], clearCart } = useCart() ?? {};
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pin: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const revealRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    setCartCount(items.reduce((s, i) => s + i.quantity, 0));
  }, [items]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.12 }
    );
    revealRefs.current.forEach((el) => {
      if (el) {
        el.style.opacity = "0";
        el.style.transform = "translateY(24px)";
        el.style.transition = "opacity 500ms ease-out, transform 500ms ease-out";
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);

  const addRevealRef = (el: HTMLElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  const subtotal = items.reduce((sum, item) => {
    const price = item.price === 0 ? 349 : item.price;
    return sum + price * item.quantity;
  }, 0);

  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  const getDisplayPrice = (price: number) => (price === 0 ? 349 : price);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "A valid email is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone))
      newErrors.phone = "Enter a valid 10-digit phone number";
    if (!form.address.trim()) newErrors.address = "Address is required";
    if (!form.city.trim()) newErrors.city = "City is required";
    if (!form.state.trim()) newErrors.state = "State is required";
    if (!form.pin.trim() || !/^\d{6}$/.test(form.pin))
      newErrors.pin = "Enter a valid 6-digit PIN code";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total }),
      });
      const order = await res.json();

      const win = window as typeof window & { Razorpay?: new (opts: Record<string, unknown>) => { open(): void } };

      if (!win.Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => resolve();
          script.onerror = () => reject(new Error("Razorpay failed to load"));
          document.body.appendChild(script);
        });
      }

      const rzp = new win.Razorpay!({
        key: "rzp_test_",
        amount: order.amount,
        currency: "INR",
        name: "Pale",
        description: "Artisanal Frozen Moments",
        handler: () => {
          clearCart?.();
          router.push("/");
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: "#9B8B6F",
        },
      });
      rzp.open();
    } catch {
      alert("Payment gateway error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    height: "52px",
    border: `1.5px solid ${errors[field] ? "#c0392b" : "#E0D9CF"}`,
    borderRadius: "12px",
    padding: "0 16px",
    fontSize: "15px",
    fontFamily: "'DM Sans', sans-serif",
    color: "var(--text)",
    backgroundColor: "#FFFCF8",
    outline: "none",
    transition: "border-color 200ms ease",
    boxSizing: "border-box",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "12px",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "var(--muted)",
    marginBottom: "8px",
  };

  if (items.length === 0) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--bg)",
          fontFamily: "'DM Sans', sans-serif",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,500;1,700&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');
          :root { --bg: #FAF7F2; --surface: #D4C5B0; --primary: #1A1A1A; --accent: #9B8B6F; --text: #1A1A1A; --muted: #C9B8A3; }
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { background-color: var(--bg); }
          button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
          a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        `}</style>

        {/* Nav */}
        <nav
          style={{
            position: "sticky",
            top: 0,
            zIndex: 50,
            backgroundColor: "#FFFFFF",
            borderBottom: "1px solid #EEEEEE",
            transition: "background-color 200ms ease-in-out",
          }}
        >
          <div
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "0 32px",
              height: "72px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <button
              onClick={() => router.push("/")}
              style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              <span
                style={{
                  fontFamily: "'Raleway', sans-serif",
                  fontWeight: 700,
                  fontSize: "24px",
                  letterSpacing: "-0.02em",
                  color: "var(--text)",
                }}
              >
                pale
              </span>
            </button>
            <button
              onClick={() => router.push("/shop")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                color: "var(--accent)",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              Continue Shopping
            </button>
          </div>
        </nav>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "32px",
            padding: "96px 32px",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "var(--surface)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </div>
          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.02em",
                color: "var(--text)",
                marginBottom: "16px",
              }}
            >
              Your cart is empty
            </h1>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "16px",
                lineHeight: 1.7,
                color: "var(--muted)",
                maxWidth: "400px",
              }}
            >
              Looks like you haven't added any flavours yet. Explore our artisanal collection.
            </p>
          </div>
          <button
            onClick={() => router.push("/shop")}
            style={{
              padding: "16px 40px",
              borderRadius: "12px",
              border: "none",
              cursor: "pointer",
              backgroundColor: "var(--primary)",
              color: "#FAF7F2",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              fontSize: "16px",
              letterSpacing: "0.01em",
              transition: "transform 150ms ease, box-shadow 150ms ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.02)";
              e.currentTarget.style.boxShadow = "0 10px 30px -10px #1A1A1A40";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "none";
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg)",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Raleway:ital,wght@0,400;0,500;0,600;0,700;1,500;1,700&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');
        :root { --bg: #FAF7F2; --surface: #D4C5B0; --primary: #1A1A1A; --accent: #9B8B6F; --text: #1A1A1A; --muted: #C9B8A3; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background-color: var(--bg); }
        button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        input:focus { border-color: var(--accent) !important; box-shadow: 0 0 0 3px #9B8B6F22; }
        select:focus { border-color: var(--accent) !important; outline: none; box-shadow: 0 0 0 3px #9B8B6F22; }
        @media (max-width: 768px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
          .nav-links { display: none !important; }
          .mobile-nav-toggle { display: flex !important; }
          .form-row { grid-template-columns: 1fr !important; }
          .section-pad { padding: 48px 20px !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav-toggle { display: none !important; }
        }
      `}</style>

      {/* NAVIGATION */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          backgroundColor: scrolled ? "#FFFFFF" : "#FAF7F2",
          borderBottom: scrolled ? "1px solid #EEEEEE" : "1px solid transparent",
          transition: "background-color 200ms ease-in-out, border-color 200ms ease-in-out",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 32px",
            height: "72px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Mobile hamburger */}
          <button
            className="mobile-nav-toggle"
            onClick={() => setMobileNavOpen(true)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "8px",
              display: "none",
              flexDirection: "column",
              gap: "5px",
            }}
            aria-label="Open navigation"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "20px",
                  height: "2px",
                  backgroundColor: "var(--text)",
                  borderRadius: "2px",
                  transition: "transform 250ms ease-in-out, opacity 250ms ease-in-out",
                }}
              />
            ))}
          </button>

          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
            aria-label="Go to home"
          >
            <span
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontWeight: 700,
                fontSize: "26px",
                letterSpacing: "-0.03em",
                color: "var(--text)",
              }}
            >
              pale
            </span>
          </button>

          {/* Desktop nav links */}
          <div
            className="nav-links"
            style={{ display: "flex", gap: "40px", alignItems: "center" }}
          >
            {["Flavours", "Seasonal", "Our Story", "Gifts"].map((link) => (
              <button
                key={link}
                onClick={() => router.push("/shop")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "15px",
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                  color: "var(--text)",
                  transition: "color 150ms ease",
                  padding: "4px 0",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Cart icon */}
          <button
            onClick={() => router.push("/checkout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              padding: "8px",
            }}
            aria-label="View cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "2px",
                  right: "2px",
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  backgroundColor: "#c0392b",
                  color: "#fff",
                  fontSize: "9px",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      {mobileNavOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            backgroundColor: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            padding: "24px 32px",
            animation: "slideInLeft 300ms ease-out",
          }}
        >
          <style>{`
            @keyframes slideInLeft { from { transform: translateX(-100%); } to { transform: translateX(0); } }
          `}</style>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "48px" }}>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "26px", letterSpacing: "-0.03em", color: "var(--text)" }}>pale</span>
            <button
              onClick={() => setMobileNavOpen(false)}
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}
              aria-label="Close navigation"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Flavours", "Seasonal", "Our Story", "Gifts"].map((link) => (
              <button
                key={link}
                onClick={() => { setMobileNavOpen(false); router.push("/shop"); }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "24px",
                  fontWeight: 500,
                  color: "var(--text)",
                  textAlign: "left",
                  padding: "12px 0",
                  height: "48px",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* CHECKOUT BREADCRUMB */}
      <div
        style={{
          borderBottom: "1px solid #EDE8E0",
          backgroundColor: "var(--bg)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "16px 32px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <button
            onClick={() => router.push("/")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: "var(--muted)",
              transition: "color 150ms ease",
              padding: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            Home
          </button>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <button
            onClick={() => router.push("/shop")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: "var(--muted)",
              transition: "color 150ms ease",
              padding: 0,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
          >
            Shop
          </button>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "13px",
              color: "var(--text)",
              fontWeight: 500,
            }}
          >
            Checkout
          </span>
        </div>
      </div>

      {/* MAIN CHECKOUT CONTENT */}
      <main
        className="section-pad"
        style={{ maxWidth: "1280px", margin: "0 auto", padding: "64px 32px 96px" }}
      >
        {/* Page heading */}
        <div
          ref={addRevealRef}
          style={{ marginBottom: "48px" }}
        >
          <span
            style={{
              display: "block",
              fontSize: "11px",
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "12px",
            }}
          >
            Almost there
          </span>
          <h1
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              color: "var(--text)",
            }}
          >
            Complete your order
          </h1>
        </div>

        {/* Grid: Form + Summary */}
        <div
          className="checkout-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 420px",
            gap: "48px",
            alignItems: "start",
          }}
        >
          {/* LEFT: FORM */}
          <div ref={addRevealRef}>
            {/* Contact Information */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                padding: "40px",
                marginBottom: "24px",
                boxShadow: "0 4px 32px -8px #1A1A1A18",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "32px",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    1
                  </span>
                </div>
                <h2
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    letterSpacing: "-0.01em",
                    color: "var(--text)",
                  }}
                >
                  Contact Information
                </h2>
              </div>

              <div
                className="form-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <label htmlFor="name" style={labelStyle}>Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Aanya Kapoor"
                    value={form.name}
                    onChange={handleChange}
                    style={inputStyle("name")}
                    autoComplete="name"
                  />
                  {errors.name && (
                    <span
                      style={{
                        display: "block",
                        marginTop: "6px",
                        fontSize: "12px",
                        color: "#c0392b",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {errors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="email" style={labelStyle}>Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="aanya@email.com"
                    value={form.email}
                    onChange={handleChange}
                    style={inputStyle("email")}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <span
                      style={{
                        display: "block",
                        marginTop: "6px",
                        fontSize: "12px",
                        color: "#c0392b",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="phone" style={labelStyle}>Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={handleChange}
                  style={{ ...inputStyle("phone"), maxWidth: "320px" }}
                  autoComplete="tel"
                  maxLength={10}
                />
                {errors.phone && (
                  <span
                    style={{
                      display: "block",
                      marginTop: "6px",
                      fontSize: "12px",
                      color: "#c0392b",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            {/* Delivery Address */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                padding: "40px",
                boxShadow: "0 4px 32px -8px #1A1A1A18",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "32px",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#FFFFFF",
                    }}
                  >
                    2
                  </span>
                </div>
                <h2
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    letterSpacing: "-0.01em",
                    color: "var(--text)",
                  }}
                >
                  Delivery Address
                </h2>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label htmlFor="address" style={labelStyle}>Street Address</label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="Flat / House No., Street, Locality"
                  value={form.address}
                  onChange={handleChange}
                  style={inputStyle("address")}
                  autoComplete="street-address"
                />
                {errors.address && (
                  <span
                    style={{
                      display: "block",
                      marginTop: "6px",
                      fontSize: "12px",
                      color: "#c0392b",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {errors.address}
                  </span>
                )}
              </div>

              <div
                className="form-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  marginBottom: "20px",
                }}
              >
                <div>
                  <label htmlFor="city" style={labelStyle}>City</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="Mumbai"
                    value={form.city}
                    onChange={handleChange}
                    style={inputStyle("city")}
                    autoComplete="address-level2"
                  />
                  {errors.city && (
                    <span
                      style={{
                        display: "block",
                        marginTop: "6px",
                        fontSize: "12px",
                        color: "#c0392b",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {errors.city}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="pin" style={labelStyle}>PIN Code</label>
                  <input
                    id="pin"
                    name="pin"
                    type="text"
                    placeholder="400001"
                    value={form.pin}
                    onChange={handleChange}
                    style={inputStyle("pin")}
                    autoComplete="postal-code"
                    maxLength={6}
                  />
                  {errors.pin && (
                    <span
                      style={{
                        display: "block",
                        marginTop: "6px",
                        fontSize: "12px",
                        color: "#c0392b",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {errors.pin}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="state" style={labelStyle}>State</label>
                <select
                  id="state"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  style={{
                    ...inputStyle("state"),
                    maxWidth: "320px",
                    appearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23C9B8A3' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 16px center",
                    paddingRight: "48px",
                    cursor: "pointer",
                  }}
                >
                  <option value="">Select a state</option>
                  {[
                    "Andhra Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi",
                    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
                    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
                    "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
                    "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
                    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
                  ].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                {errors.state && (
                  <span
                    style={{
                      display: "block",
                      marginTop: "6px",
                      fontSize: "12px",
                      color: "#c0392b",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {errors.state}
                  </span>
                )}
              </div>
            </div>

            {/* Trust strip */}
            <div
              ref={addRevealRef}
              style={{
                marginTop: "32px",
                padding: "20px 28px",
                borderRadius: "16px",
                backgroundColor: "var(--surface)",
                display: "flex",
                flexWrap: "wrap",
                gap: "24px",
                alignItems: "center",
              }}
            >
              {[
                { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>), text: "Secure SSL Payment" },
                { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13" rx="2" /><path d="M16 8h4l3 4v3h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>), text: "Free shipping over ₹500" },
                { icon: (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>), text: "Made in India" },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "var(--text)",
                  }}
                >
                  {item.icon}
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div
            ref={addRevealRef}
            style={{ position: "sticky", top: "104px" }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 8px 40px -12px #1A1A1A28",
              }}
            >
              {/* Summary header */}
              <div
                style={{
                  padding: "28px 32px 24px",
                  borderBottom: "1px solid #EDE8E0",
                  backgroundColor: "var(--bg)",
                }}
              >
                <h2
                  style={{
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 700,
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                    color: "var(--text)",
                    marginBottom: "4px",
                  }}
                >
                  Order Summary
                </h2>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "13px",
                    color: "var(--muted)",
                  }}
                >
                  {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
                </p>
              </div>

              {/* Items list */}
              <div
                style={{
                  padding: "24px 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  maxHeight: "320px",
                  overflowY: "auto",
                }}
              >
                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      gap: "16px",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "68px",
                        height: "68px",
                        borderRadius: "12px",
                        overflow: "hidden",
                        flexShrink: 0,
                        backgroundColor: "var(--bg)",
                      }}
                    >
                      <img
                        src={item.image || "/product-1.jpg"}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 400ms ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "14px",
                          fontWeight: 600,
                          color: "var(--text)",
                          marginBottom: "4px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {item.name}
                      </p>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "13px",
                          color: "var(--muted)",
                        }}
                      >
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "var(--accent)",
                        }}
                      >
                        ₹{(getDisplayPrice(item.price) * item.quantity).toLocaleString("en-IN")}
                      </p>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "12px",
                          color: "var(--muted)",
                          marginTop: "2px",
                        }}
                      >
                        ₹{getDisplayPrice(item.price).toLocaleString("en-IN")} each
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo code row */}
              <div
                style={{
                  padding: "0 32px 24px",
                  display: "flex",
                  gap: "8px",
                }}
              >
                <input
                  type="text"
                  placeholder="Promo code"
                  style={{
                    flex: 1,
                    height: "44px",
                    border: "1.5px solid #E0D9CF",
                    borderRadius: "10px",
                    padding: "0 14px",
                    fontSize: "14px",
                    fontFamily: "'DM Sans', sans-serif",
                    color: "var(--text)",
                    backgroundColor: "#FFFCF8",
                    outline: "none",
                  }}
                />
                <button
                  style={{
                    height: "44px",
                    padding: "0 20px",
                    borderRadius: "10px",
                    border: "1.5px solid var(--surface)",
                    backgroundColor: "transparent",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "var(--accent)",
                    cursor: "pointer",
                    transition: "background-color 150ms ease, color 150ms ease",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--accent)";
                    e.currentTarget.style.color = "#FFFFFF";
                    e.currentTarget.style.borderColor = "var(--accent)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "var(--accent)";
                    e.currentTarget.style.borderColor = "var(--surface)";
                  }}
                >
                  Apply
                </button>
              </div>

              {/* Price breakdown */}
              <div
                style={{
                  padding: "24px 32px",
                  borderTop: "1px solid #EDE8E0",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      color: "var(--muted)",
                    }}
                  >
                    Subtotal
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "var(--text)",
                    }}
                  >
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      color: "var(--muted)",
                    }}
                  >
                    Shipping
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: shipping === 0 ? "#4A6D56" : "var(--text)",
                    }}
                  >
                    {shipping === 0 ? (
                      <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: "#4A6D56",
                          }}
                        >
                          Free
                        </span>
                      </span>
                    ) : (
                      `₹${shipping.toLocaleString("en-IN")}`
                    )}
                  </span>
                </div>

                {shipping > 0 && (
                  <div
                    style={{
                      padding: "10px 14px",
                      borderRadius: "10px",
                      backgroundColor: "#F0F8F2",
                      fontSize: "12px",
                      fontFamily: "'DM Sans', sans-serif",
                      color: "#4A6D56",
                      lineHeight: 1.5,
                    }}
                  >
                    Add ₹{(500 - subtotal).toLocaleString("en-IN")} more for free shipping
                  </div>
                )}

                <div
                  style={{
                    height: "1px",
                    backgroundColor: "#EDE8E0",
                    margin: "4px 0",
                  }}
                />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "17px",
                      fontWeight: 700,
                      color: "var(--text)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Total
                  </span>
                  <span
                    style={{
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "var(--accent)",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    ₹{total.toLocaleString("en-IN")}
                  </span>
                </div>

                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "12px",
                    color: "var(--muted)",
                  }}
                >
                  Including all applicable taxes
                </p>
              </div>

              {/* CTA Button */}
              <div style={{ padding: "0 32px 32px" }}>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isLoading}
                  style={{
                    width: "100%",
                    height: "56px",
                    borderRadius: "14px",
                    border: "none",
                    cursor: isLoading ? "not-allowed" : "pointer",
                    backgroundColor: isLoading ? "var(--surface)" : "var(--primary)",
                    color: isLoading ? "var(--muted)" : "#FAF7F2",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: "16px",
                    letterSpacing: "0.01em",
                    transition: "transform 150ms ease, box-shadow 150ms ease, background-color 200ms ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.transform = "scale(1.02)";
                      e.currentTarget.style.boxShadow = "0 12px 32px -8px #1A1A1A40";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  onMouseDown={(e) => {
                    if (!isLoading) e.currentTarget.style.transform = "scale(0.98)";
                  }}
                  onMouseUp={(e) => {
                    if (!isLoading) e.currentTarget.style.transform = "scale(1.02)";
                  }}
                >
                  {isLoading ? (
                    <>
                      <span
                        style={{
                          width: "18px",
                          height: "18px",
                          border: "2px solid var(--muted)",
                          borderTopColor: "var(--accent)",
                          borderRadius: "50%",
                          animation: "spin 700ms linear infinite",
                          display: "inline-block",
                        }}
                      />
                      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                      Processing...
                    </>
                  ) : (
                    <>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                        <path d="M1 10h22" />
                      </svg>
                      Place Order · Pay Now
                    </>
                  )}
                </button>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                    marginTop: "16px",
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "12px",
                      color: "var(--muted)",
                    }}
                  >
                    Secured by Razorpay · 256-bit SSL
                  </span>
                </div>
              </div>
            </div>

            {/* Rating trust signal */}
            <div
              ref={addRevealRef}
              style={{
                marginTop: "20px",
                padding: "20px 24px",
                borderRadius: "16px",
                backgroundColor: "var(--surface)",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "2px",
                }}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: "var(--text)",
                  lineHeight: 1.5,
                }}
              >
                <strong>4.9 / 5</strong> from 12,000+ happy customers
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer
        style={{
          backgroundColor: "#F9F8F6",
          borderTop: "1px solid #EEEEEE",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "64px 32px 40px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "48px",
              marginBottom: "48px",
            }}
          >
            {/* Column 1 */}
            <div>
              <span
                style={{
                  display: "block",
                  fontFamily: "'Raleway', sans-serif",
                  fontWeight: 700,
                  fontSize: "24px",
                  letterSpacing: "-0.03em",
                  color: "var(--text)",
                  marginBottom: "12px",
                }}
              >
                pale
              </span>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: "var(--muted)",
                  lineHeight: 1.6,
                  marginBottom: "20px",
                }}
              >
                Crafted with care, savored with joy.
              </p>
              <div style={{ display: "flex", gap: "16px" }}>
                <button
                  onClick={() => window.open("https://instagram.com", "_blank")}
                  style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}
                  aria-label="Instagram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </button>
                <button
                  onClick={() => window.open("https://facebook.com", "_blank")}
                  style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}
                  aria-label="Facebook"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Column 2: Shop */}
            <div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  marginBottom: "16px",
                }}
              >
                Shop
              </p>
              {["Flavours", "Gift Cards", "Wholesale"].map((link) => (
                <button
                  key={link}
                  onClick={() => router.push("/shop")}
                  style={{
                    display: "block",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "15px",
                    color: "#4A4A4A",
                    lineHeight: "2",
                    padding: 0,
                    textAlign: "left",
                    transition: "color 150ms ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A4A")}
                >
                  {link}
                </button>
              ))}
            </div>

            {/* Column 3: Learn */}
            <div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  marginBottom: "16px",
                }}
              >
                Learn
              </p>
              {["Our Story", "Sourcing", "Press"].map((link) => (
                <button
                  key={link}
                  onClick={() => router.push("/")}
                  style={{
                    display: "block",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "15px",
                    color: "#4A4A4A",
                    lineHeight: "2",
                    padding: 0,
                    textAlign: "left",
                    transition: "color 150ms ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#4A4A4A")}
                >
                  {link}
                </button>
              ))}
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "var(--text)",
                  marginBottom: "16px",
                }}
              >
                Stay in the loop
              </p>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "14px",
                  color: "var(--muted)",
                  lineHeight: 1.6,
                  marginBottom: "16px",
                }}
              >
                New flavours, seasonal drops, and tasteful updates.
              </p>
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  width: "100%",
                  height: "44px",
                  border: "1px solid #CCCCCC",
                  borderRadius: "10px",
                  padding: "0 16px",
                  fontSize: "15px",
                  fontFamily: "'DM Sans', sans-serif",
                  color: "var(--text)",
                  backgroundColor: "#FFFFFF",
                  outline: "none",
                  marginBottom: "10px",
                  boxSizing: "border-box",
                }}
              />
              <button
                style={{
                  width: "100%",
                  height: "44px",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor: "var(--accent)",
                  color: "#FFFFFF",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "15px",
                  transition: "transform 150ms ease, opacity 150ms ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "0.9";
                  e.currentTarget.style.transform = "scale(1.01)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Subscribe
              </button>
            </div>
          </div>

          {/* Bottom strip */}
          <div
            style={{
              borderTop: "1px solid #EEEEEE",
              paddingTop: "24px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "13px",
                color: "var(--muted)",
              }}
            >
              © 2025 Pale ·{" "}
              <button
                onClick={() => router.push("/")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: "var(--muted)",
                  padding: 0,
                  textDecoration: "underline",
                  textUnderlineOffset: "2px",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                Privacy Policy
              </button>{" "}
              ·{" "}
              <button
                onClick={() => router.push("/")}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px",
                  color: "var(--muted)",
                  padding: 0,
                  textDecoration: "underline",
                  textUnderlineOffset: "2px",
                  transition: "color 150ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                Terms
              </button>
            </p>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              {["Visa", "MC", "Amex", "UPI"].map((method) => (
                <div
                  key={method}
                  style={{
                    height: "28px",
                    padding: "0 10px",
                    borderRadius: "6px",
                    border: "1px solid #E0D9CF",
                    backgroundColor: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "10px",
                      fontWeight: 600,
                      color: "#999999",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {method}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}