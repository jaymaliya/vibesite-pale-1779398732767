"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

const QUICK_LINKS: { label: string; route?: string; anchor?: string }[] = [
  { label: "Home", route: "/" },
  { label: "Shop", route: "/shop" },
  { label: "Our Story", anchor: "about" },
  { label: "Gifts", anchor: "gifts" },
];

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubscribed(true);
    setEmail("");
  }

  function handleLinkClick(link: (typeof QUICK_LINKS)[number]) {
    if (link.route) {
      router.push(link.route);
    } else if (link.anchor) {
      const el = document.getElementById(link.anchor);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  return (
    <footer
      style={{
        backgroundColor: "#FAF7F2",
        borderTop: "1px solid #D4C5B0",
        fontFamily: "'DM Sans', sans-serif",
        color: "#1A1A1A",
      }}
    >
      {/* Main footer content */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "96px 32px 64px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 48,
        }}
      >
        {/* Brand column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Logo */}
          <button
            onClick={() => router.push("/")}
            aria-label="Go to homepage"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              textAlign: "left",
              outline: "none",
              width: "fit-content",
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            <svg
              width="72"
              height="28"
              viewBox="0 0 72 28"
              fill="none"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
            >
              <text
                x="0"
                y="22"
                fontFamily="'Raleway', sans-serif"
                fontWeight="700"
                fontSize="24"
                letterSpacing="-0.48"
                fill="#1A1A1A"
              >
                Pale
              </text>
            </svg>
          </button>

          <p
            style={{
              fontSize: 15,
              lineHeight: 1.7,
              color: "#9B8B6F",
              maxWidth: 280,
              margin: 0,
            }}
          >
            Artisanal frozen moments, beautifully simple. Crafted with intention, savoured slowly.
          </p>

          {/* Trust signals */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <TrustPill text="Made in India" />
            <TrustPill text="Free shipping above ₹499" />
            <TrustPill text="No artificial flavours" />
          </div>

          {/* Social icons */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
            <SocialButton
              href="https://instagram.com"
              label="Instagram"
              icon={<InstagramIcon />}
            />
            <SocialButton
              href="https://twitter.com"
              label="Twitter / X"
              icon={<TwitterIcon />}
            />
            <SocialButton
              href="https://wa.me"
              label="WhatsApp"
              icon={<WhatsAppIcon />}
            />
          </div>
        </div>

        {/* Quick links */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <h3
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#9B8B6F",
              margin: 0,
            }}
          >
            Quick Links
          </h3>
          <nav aria-label="Footer quick links" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {QUICK_LINKS.map((link) => (
              <FooterLinkButton
                key={link.label}
                label={link.label}
                onClick={() => handleLinkClick(link)}
              />
            ))}
          </nav>
        </div>

        {/* Contact & info */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <h3
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#9B8B6F",
              margin: 0,
            }}
          >
            Get in Touch
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <a
              href="mailto:hello@pale.in"
              style={{
                fontSize: 15,
                color: "#1A1A1A",
                textDecoration: "none",
                fontWeight: 400,
                outline: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#9B8B6F";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#1A1A1A";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 0 2px #9B8B6F";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                (e.currentTarget as HTMLAnchorElement).style.color = "#1A1A1A";
              }}
            >
              hello@pale.in
            </a>
            <p style={{ fontSize: 15, color: "#C9B8A3", margin: 0, lineHeight: 1.6 }}>
              Bengaluru, Karnataka, India
            </p>
            <p style={{ fontSize: 14, color: "#C9B8A3", margin: 0, lineHeight: 1.6 }}>
              Mon–Sat: 9am–6pm IST
            </p>
          </div>

          {/* Razorpay trust badge */}
          <div
            style={{
              marginTop: 8,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              backgroundColor: "#D4C5B0",
              borderRadius: 8,
              padding: "8px 12px",
              width: "fit-content",
            }}
          >
            <ShieldIcon />
            <span style={{ fontSize: 13, color: "#1A1A1A", fontWeight: 500 }}>
              Secured by Razorpay
            </span>
          </div>
        </div>

        {/* Newsletter */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h3
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontWeight: 600,
                fontSize: 14,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#9B8B6F",
                margin: "0 0 8px 0",
              }}
            >
              Stay in the Loop
            </h3>
            <p style={{ fontSize: 15, color: "#C9B8A3", margin: 0, lineHeight: 1.6 }}>
              Seasonal drops, early access, and the quiet pleasure of knowing first.
            </p>
          </div>

          {subscribed ? (
            <div
              style={{
                backgroundColor: "rgba(155,139,111,0.12)",
                borderRadius: 12,
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <CheckCircleIcon />
              <p style={{ fontSize: 14, color: "#9B8B6F", margin: 0, fontWeight: 500 }}>
                You're on the list. Something delicate is coming your way.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              noValidate
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <label
                  htmlFor="newsletter-email"
                  style={{ fontSize: 13, color: "#9B8B6F", fontWeight: 500 }}
                >
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError("");
                  }}
                  placeholder="you@example.com"
                  aria-describedby={emailError ? "email-error" : undefined}
                  aria-invalid={!!emailError}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    fontSize: 15,
                    color: "#1A1A1A",
                    backgroundColor: "#FAF7F2",
                    border: emailError ? "1.5px solid #8b3a2f" : "1.5px solid #D4C5B0",
                    borderRadius: 12,
                    outline: "none",
                    fontFamily: "'DM Sans', sans-serif",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s cubic-bezier(0.4,0,0.2,1), box-shadow 0.2s cubic-bezier(0.4,0,0.2,1)",
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLInputElement).style.borderColor = "#9B8B6F";
                    (e.currentTarget as HTMLInputElement).style.boxShadow = "0 0 0 3px rgba(155,139,111,0.15)";
                  }}
                  onBlur={(e) => {
                    if (!emailError) {
                      (e.currentTarget as HTMLInputElement).style.borderColor = "#D4C5B0";
                    }
                    (e.currentTarget as HTMLInputElement).style.boxShadow = "none";
                  }}
                />
                {emailError && (
                  <p
                    id="email-error"
                    role="alert"
                    style={{ fontSize: 13, color: "#8b3a2f", margin: 0 }}
                  >
                    {emailError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                style={{
                  backgroundColor: "#1A1A1A",
                  color: "#FAF7F2",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                  padding: "14px 24px",
                  borderRadius: 12,
                  fontFamily: "'DM Sans', sans-serif",
                  outline: "none",
                  transition: "transform 0.25s cubic-bezier(0.4,0,0.2,1), background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#2e2e2e";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#1A1A1A";
                }}
                onMouseDown={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)";
                }}
                onMouseUp={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.02)";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 3px rgba(155,139,111,0.40)";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
                  (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#1A1A1A";
                }}
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 32px",
        }}
      >
        <div
          style={{
            height: 1,
            backgroundColor: "#D4C5B0",
            borderRadius: 1,
          }}
        />
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "24px 32px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <p style={{ fontSize: 14, color: "#C9B8A3", margin: 0 }}>
          &copy; {new Date().getFullYear()} Pale. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              color: "#C9B8A3",
              padding: 0,
              fontFamily: "'DM Sans', sans-serif",
              outline: "none",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#9B8B6F"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#C9B8A3"; }}
            onFocus={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F"; }}
            onBlur={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; (e.currentTarget as HTMLButtonElement).style.color = "#C9B8A3"; }}
          >
            Privacy Policy
          </button>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              color: "#C9B8A3",
              padding: 0,
              fontFamily: "'DM Sans', sans-serif",
              outline: "none",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#9B8B6F"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#C9B8A3"; }}
            onFocus={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F"; }}
            onBlur={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; (e.currentTarget as HTMLButtonElement).style.color = "#C9B8A3"; }}
          >
            Terms of Service
          </button>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              color: "#C9B8A3",
              padding: 0,
              fontFamily: "'DM Sans', sans-serif",
              outline: "none",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#9B8B6F"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#C9B8A3"; }}
            onFocus={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F"; }}
            onBlur={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "none"; (e.currentTarget as HTMLButtonElement).style.color = "#C9B8A3"; }}
          >
            Refund Policy
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ── Sub-components ── */

function TrustPill({ text }: { text: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        width: "fit-content",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "9999px",
          backgroundColor: "#9B8B6F",
          flexShrink: 0,
        }}
        aria-hidden="true"
      />
      <span style={{ fontSize: 14, color: "#9B8B6F", fontWeight: 400 }}>{text}</span>
    </div>
  );
}

function FooterLinkButton({ label, onClick }: { label: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => {
        setHovered(true);
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 0 2px #9B8B6F";
      }}
      onBlur={(e) => {
        setHovered(false);
        (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
      }}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontSize: 15,
        color: hovered ? "#9B8B6F" : "#1A1A1A",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        padding: 0,
        textAlign: "left",
        outline: "none",
        borderRadius: 4,
        transition: "color 0.2s cubic-bezier(0.4,0,0.2,1)",
      }}
    >
      {label}
    </button>
  );
}

function SocialButton({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        borderRadius: "9999px",
        backgroundColor: "rgba(155,139,111,0.12)",
        color: "#9B8B6F",
        textDecoration: "none",
        outline: "none",
        transition: "background-color 0.2s cubic-bezier(0.4,0,0.2,1), transform 0.25s cubic-bezier(0.4,0,0.2,1)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(155,139,111,0.24)";
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(155,139,111,0.12)";
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
      }}
      onFocus={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 0 2px #9B8B6F";
      }}
      onBlur={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(155,139,111,0.12)";
        (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
      }}
    >
      {icon}
    </a>
  );
}

/* ── Inline SVG Icons ── */

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B8B6F"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="#9B8B6F" stroke="none" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B8B6F"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4l16 16M4 20L20 4" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B8B6F"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B8B6F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#9B8B6F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}