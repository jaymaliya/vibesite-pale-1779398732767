"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

const NAV_LINKS: { label: string; route?: string; anchor?: string }[] = [
  { label: "Flavours", anchor: "flavours" },
  { label: "Seasonal", anchor: "seasonal" },
  { label: "Our Story", anchor: "about" },
  { label: "Gifts", anchor: "gifts" },
];

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [badgePop, setBadgePop] = useState(false);
  const prevTotalRef = useRef(totalItems);

  // Scroll shadow
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Badge pop animation on cart change
  useEffect(() => {
    if (totalItems !== prevTotalRef.current) {
      setBadgePop(true);
      const t = setTimeout(() => setBadgePop(false), 350);
      prevTotalRef.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function handleNavClick(link: (typeof NAV_LINKS)[number]) {
    setMenuOpen(false);
    if (link.route) {
      router.push(link.route);
    } else if (link.anchor) {
      const el = document.getElementById(link.anchor);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  function handleCartClick() {
    setMenuOpen(false);
    router.push("/checkout");
  }

  function handleLogoClick() {
    setMenuOpen(false);
    router.push("/");
  }

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "#FAF7F2",
          boxShadow: scrolled
            ? "0 2px 16px 0 rgba(26,26,26,0.10)"
            : "none",
          transition: "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <nav
          aria-label="Main navigation"
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 32px",
            height: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Logo — far left */}
          <button
            onClick={handleLogoClick}
            aria-label="Go to homepage"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "4px 0",
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
            }}
          >
            <svg
              width="80"
              height="32"
              viewBox="0 0 80 32"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <text
                x="0"
                y="24"
                fontFamily="'Raleway', sans-serif"
                fontWeight="700"
                fontSize="28"
                letterSpacing="-0.56"
                fill="#1A1A1A"
              >
                Pale
              </text>
            </svg>
          </button>

          {/* Desktop nav links — centered absolutely */}
          <div
            aria-label="Site navigation links"
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 40,
            }}
            className="hidden-mobile"
          >
            {NAV_LINKS.map((link) => (
              <NavLinkButton
                key={link.label}
                label={link.label}
                onClick={() => handleNavClick(link)}
              />
            ))}
          </div>

          {/* Right side: cart + hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, flexShrink: 0 }}>
            {/* Cart icon */}
            <button
              onClick={handleCartClick}
              aria-label={`Open cart — ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                position: "relative",
                padding: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 8,
                outline: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "rgba(155,139,111,0.10)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              {/* Cart SVG */}
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1A1A1A"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>

              {/* Badge */}
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: -2,
                    right: -2,
                    width: 14,
                    height: 14,
                    borderRadius: "9999px",
                    backgroundColor: "#D32F2F",
                    color: "#ffffff",
                    fontSize: 10,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    lineHeight: 1,
                    transform: badgePop ? "scale(1.35)" : "scale(1)",
                    transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 5,
                borderRadius: 8,
                outline: "none",
              }}
              className="show-mobile"
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              {/* Three bars / X */}
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: "#1A1A1A",
                  borderRadius: 2,
                  transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
                  transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: "#1A1A1A",
                  borderRadius: 2,
                  opacity: menuOpen ? 0 : 1,
                  transition: "opacity 0.2s cubic-bezier(0.4,0,0.2,1)",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 22,
                  height: 2,
                  backgroundColor: "#1A1A1A",
                  borderRadius: 2,
                  transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
                  transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
                }}
              />
            </button>
          </div>
        </nav>

        {/* Responsive: hide desktop links on mobile, hide hamburger on desktop */}
        <style>{`
          @media (min-width: 768px) {
            .show-mobile { display: none !important; }
            .hidden-mobile { display: flex !important; }
          }
          @media (max-width: 767px) {
            .show-mobile { display: flex !important; }
            .hidden-mobile { display: none !important; }
          }
        `}</style>
      </header>

      {/* Mobile overlay menu */}
      <div
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Mobile navigation"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 49,
          backgroundColor: "#FAF7F2",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-12px)",
          transition: "opacity 0.3s cubic-bezier(0.4,0,0.2,1), transform 0.3s cubic-bezier(0.4,0,0.2,1)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {NAV_LINKS.map((link) => (
          <button
            key={link.label}
            onClick={() => handleNavClick(link)}
            tabIndex={menuOpen ? 0 : -1}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 28,
              fontWeight: 500,
              color: "#1A1A1A",
              letterSpacing: "-0.01em",
              fontFamily: "'Raleway', sans-serif",
              padding: "8px 24px",
              borderRadius: 12,
              outline: "none",
              transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#9B8B6F";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#1A1A1A";
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            {link.label}
          </button>
        ))}

        <button
          onClick={handleCartClick}
          tabIndex={menuOpen ? 0 : -1}
          style={{
            marginTop: 16,
            backgroundColor: "#1A1A1A",
            color: "#FAF7F2",
            border: "none",
            cursor: "pointer",
            fontSize: 16,
            fontWeight: 500,
            letterSpacing: "0.01em",
            padding: "16px 48px",
            borderRadius: 12,
            fontFamily: "'DM Sans', sans-serif",
            outline: "none",
            transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          }}
          onMouseDown={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
          }}
          onMouseUp={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
          }}
          onFocus={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F";
          }}
          onBlur={(e) => {
            (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
          }}
        >
          View Cart {totalItems > 0 ? `(${totalItems})` : ""}
        </button>
      </div>
    </>
  );
}

function NavLinkButton({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F";
      }}
      onBlur={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
        setHovered(false);
      }}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: 16,
        fontWeight: 500,
        letterSpacing: "0.01em",
        color: hovered ? "#9B8B6F" : "#1A1A1A",
        fontFamily: "'DM Sans', sans-serif",
        padding: "4px 0",
        borderRadius: 4,
        position: "relative",
        outline: "none",
        transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {label}
      <span
        style={{
          position: "absolute",
          bottom: -2,
          left: 0,
          right: 0,
          height: 1.5,
          backgroundColor: "#9B8B6F",
          borderRadius: 1,
          transform: hovered ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left center",
          transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1)",
        }}
        aria-hidden="true"
      />
    </button>
  );
}