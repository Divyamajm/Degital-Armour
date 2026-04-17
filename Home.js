import React from "react";
import { Link } from "react-router-dom";
import {
  Shield, Lock, Eye, MapPin, FileKey, Fingerprint,
  ChevronRight, Zap, Users, CheckCircle
} from "lucide-react";

const features = [
  {
    icon: <Lock size={22} />, color: "#3b82f6",
    title: "AES-256 Encryption",
    desc: "Every report is encrypted end-to-end. Raw data never touches our servers in plaintext.",
  },
  {
    icon: <Eye size={22} />, color: "#10b981",
    title: "Zero Knowledge",
    desc: "We verify reports exist without knowing who submitted them — ZKP ensures mathematical anonymity.",
  },
  {
    icon: <MapPin size={22} />, color: "#f59e0b",
    title: "Location Masking",
    desc: "Coordinates are fuzzed to ~5km precision. City-level accuracy, zero GPS fingerprinting.",
  },
  {
    icon: <Users size={22} />, color: "#8b5cf6",
    title: "Ring Signatures",
    desc: "Your identity is hidden among 5 decoy signers. Mathematically indistinguishable.",
  },
  {
    icon: <FileKey size={22} />, color: "#ef4444",
    title: "Shamir Secret Sharing",
    desc: "Decryption keys split 3-of-5. No single admin can read reports unilaterally.",
  },
  {
    icon: <Fingerprint size={22} />, color: "#06b6d4",
    title: "IPFS Evidence",
    desc: "Media files pinned to a distributed storage simulation. Tamper-evident content IDs.",
  },
];

const steps = [
  { n: "01", title: "Fill the form", desc: "Describe the issue. Upload evidence if safe to do so." },
  { n: "02", title: "We encrypt it", desc: "AES-256 encrypts your report. ZKP & ring sig generated." },
  { n: "03", title: "You get an ID", desc: "A unique DA-XXXX-XXXX code to track your report anonymously." },
  { n: "04", title: "Authorities act", desc: "Admin reviews and updates status. You track progress." },
];

const categories = [
  { label: "Civic Issues", icon: "🏙️", desc: "Potholes, broken lights, sanitation" },
  { label: "Corruption", icon: "⚖️", desc: "Bribery, official misconduct" },
  { label: "Crime", icon: "🚨", desc: "Criminal activity reports" },
  { label: "Emergency", icon: "🆘", desc: "Urgent safety situations" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section style={{ padding: "80px 0 60px", textAlign: "center", position: "relative" }}>
        {/* Glow */}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div className="container" style={{ position: "relative" }}>
          <div className="fade-in-up" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px", borderRadius: 99,
            border: "1px solid rgba(59,130,246,0.3)",
            background: "rgba(59,130,246,0.08)",
            marginBottom: 28,
          }}>
            <span className="status-dot dot-green" />
            <span style={{ fontSize: "0.8rem", fontFamily: "var(--font-mono)", color: "var(--accent)" }}>
              SECURE & ANONYMOUS SYSTEM ONLINE
            </span>
          </div>

          <h1 className="fade-in-up-1" style={{
            fontSize: "clamp(2.2rem, 6vw, 4rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 20,
            letterSpacing: "-0.03em",
          }}>
            Speak Truth.<br />
            <span style={{ color: "var(--accent)" }}>Stay Protected.</span>
          </h1>

          <p className="fade-in-up-2" style={{
            fontSize: "1.1rem",
            color: "var(--text-secondary)",
            maxWidth: 560,
            margin: "0 auto 36px",
          }}>
            A military-grade anonymous reporting platform for civic issues,
            corruption, and crime. Your identity is cryptographically protected.
          </p>

          <div className="fade-in-up-3" style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/report" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 28px" }}>
              <Shield size={18} /> Submit Report
            </Link>
            <Link to="/track" className="btn btn-outline" style={{ fontSize: "1rem", padding: "14px 28px" }}>
              <Zap size={18} /> Track Report
            </Link>
          </div>

          {/* Stat strip */}
          <div style={{
            display: "flex", gap: 40, justifyContent: "center", marginTop: 56,
            flexWrap: "wrap",
          }}>
            {[
              { label: "Encryption", value: "AES-256" },
              { label: "Anonymity", value: "Ring Sig" },
              { label: "Key Split", value: "3-of-5" },
              { label: "No Login", value: "Required" },
            ].map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
                  {s.value}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you can report */}
      <section style={{ padding: "60px 0", background: "rgba(13,21,37,0.5)" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", fontSize: "1.6rem", fontWeight: 800, marginBottom: 8 }}>
            What Can You Report?
          </h2>
          <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: 36 }}>
            Any issue that affects public safety or integrity.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            {categories.map((c) => (
              <div key={c.label} className="card" style={{ textAlign: "center", cursor: "default" }}>
                <div style={{ fontSize: "2rem", marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security features */}
      <section style={{ padding: "60px 0" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", fontSize: "1.6rem", fontWeight: 800, marginBottom: 8 }}>
            How We Protect You
          </h2>
          <p style={{ textAlign: "center", color: "var(--text-secondary)", marginBottom: 36 }}>
            Multiple layers of cryptographic protection.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {features.map((f) => (
              <div key={f.title} className="card" style={{ display: "flex", gap: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                  background: `${f.color}18`,
                  border: `1px solid ${f.color}40`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: f.color,
                }}>
                  {f.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 4, fontSize: "0.95rem" }}>{f.title}</div>
                  <div style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "60px 0", background: "rgba(13,21,37,0.5)" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", fontSize: "1.6rem", fontWeight: 800, marginBottom: 36 }}>
            How It Works
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 0 }}>
            {steps.map((s, i) => (
              <div key={s.n} style={{ display: "flex", gap: 16, padding: "0 24px 0 0", position: "relative" }}>
                {i < steps.length - 1 && (
                  <div style={{
                    position: "absolute", right: 0, top: 20,
                    width: 1, height: "calc(100% - 40px)",
                    background: "var(--border)",
                    display: window.innerWidth < 640 ? "none" : "block",
                  }} />
                )}
                <div>
                  <div style={{
                    fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--accent)",
                    marginBottom: 8, fontWeight: 700,
                  }}>{s.n}</div>
                  <div style={{ fontWeight: 700, marginBottom: 6 }}>{s.title}</div>
                  <div style={{ fontSize: "0.83rem", color: "var(--text-secondary)" }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "60px 0", textAlign: "center" }}>
        <div className="container">
          <div style={{
            background: "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(29,78,216,0.15))",
            border: "1px solid rgba(59,130,246,0.25)",
            borderRadius: "var(--radius-lg)",
            padding: "48px 24px",
          }}>
            <CheckCircle size={36} color="var(--accent-green)" style={{ marginBottom: 16 }} />
            <h2 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 12 }}>
              Your voice matters. Your safety does too.
            </h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: 28, maxWidth: 440, margin: "0 auto 28px" }}>
              No sign-up. No tracking. Just cryptographic protection and accountability.
            </p>
            <Link to="/report" className="btn btn-primary" style={{ fontSize: "1rem", padding: "14px 32px" }}>
              Submit Anonymously <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
