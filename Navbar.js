import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/report", label: "Submit Report" },
  { to: "/track", label: "Track Report" },
  { to: "/admin", label: "Admin" },
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(6,11,20,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 36, height: 36,
            background: "linear-gradient(135deg, var(--accent), #1d4ed8)",
            borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 20px var(--accent-glow)",
          }}>
            <Shield size={20} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.05rem", color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
            Digital<span style={{ color: "var(--accent)" }}>Armor</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              style={{
                padding: "7px 16px",
                borderRadius: 6,
                textDecoration: "none",
                fontSize: "0.88rem",
                fontWeight: 600,
                color: location.pathname === l.to ? "var(--accent)" : "var(--text-secondary)",
                background: location.pathname === l.to ? "rgba(59,130,246,0.1)" : "transparent",
                border: location.pathname === l.to ? "1px solid rgba(59,130,246,0.25)" : "1px solid transparent",
                transition: "all 0.2s",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", color: "var(--text-primary)", cursor: "pointer", display: "none" }}
          className="hamburger"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: "var(--bg-secondary)",
          borderBottom: "1px solid var(--border)",
          padding: "12px 24px 20px",
        }}>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "10px 0",
                textDecoration: "none",
                color: location.pathname === l.to ? "var(--accent)" : "var(--text-secondary)",
                fontWeight: 600,
                borderBottom: "1px solid var(--border)",
                fontSize: "0.95rem",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
