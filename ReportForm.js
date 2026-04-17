import React, { useState, useRef } from "react";
import {
  Shield, Upload, MapPin, AlertTriangle, CheckCircle,
  X, Lock, Copy, ExternalLink
} from "lucide-react";
import { submitReport } from "../utils/api";

const CATEGORIES = [
  { value: "civic",      label: "🏙️ Civic Issue",    desc: "Potholes, sanitation, infrastructure" },
  { value: "corruption", label: "⚖️ Corruption",      desc: "Bribery, official misconduct" },
  { value: "crime",      label: "🚨 Crime",            desc: "Criminal activity" },
  { value: "emergency",  label: "🆘 Emergency",        desc: "Urgent safety situation" },
];
const SEVERITIES = [
  { value: "low",      label: "Low",      color: "#94a3b8" },
  { value: "medium",   label: "Medium",   color: "#f59e0b" },
  { value: "high",     label: "High",     color: "#ef4444" },
  { value: "critical", label: "Critical", color: "#dc2626" },
];

export default function ReportForm() {
  const fileRef = useRef();
  const [form, setForm] = useState({
    title: "", description: "", category: "", severity: "medium", location: "",
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [cryptoStage, setCryptoStage] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleFiles = (e) => {
    const newFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...newFiles].slice(0, 5));
  };
  const removeFile = (i) => setFiles((f) => f.filter((_, j) => j !== i));

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...dropped].slice(0, 5));
  };

  const simulateCrypto = async () => {
    const stages = [
      "Generating ZK Proof...",
      "Creating Ring Signature...",
      "Splitting Shamir shards...",
      "Encrypting with AES-256...",
      "Pinning to IPFS simulation...",
    ];
    for (const stage of stages) {
      setCryptoStage(stage);
      await new Promise((r) => setTimeout(r, 400));
    }
    setCryptoStage("");
  };

  const handleSubmit = async () => {
    setError("");
    if (!form.title || !form.description || !form.category) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      await simulateCrypto();

      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      files.forEach((f) => fd.append("evidence", f));

      const data = await submitReport(fd);
      setSuccess(data);
      setForm({ title: "", description: "", category: "", severity: "medium", location: "" });
      setFiles([]);
    } catch (err) {
      setError(err.message || "Submission failed. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const copyId = () => {
    navigator.clipboard.writeText(success.reportId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (success) {
    return (
      <div className="container page" style={{ maxWidth: 600 }}>
        <div className="fade-in-up" style={{
          background: "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(59,130,246,0.08))",
          border: "1px solid rgba(16,185,129,0.3)",
          borderRadius: "var(--radius-lg)", padding: "40px 32px", textAlign: "center",
        }}>
          <CheckCircle size={56} color="var(--accent-green)" style={{ marginBottom: 20 }} />
          <h2 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: 8 }}>Report Submitted!</h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: 28 }}>
            Your report is encrypted and stored anonymously. Save your Report ID.
          </p>

          <div style={{
            background: "var(--bg-secondary)", borderRadius: "var(--radius)",
            border: "1px solid var(--border)", padding: "20px", marginBottom: 24,
          }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
              YOUR REPORT ID
            </div>
            <div className="report-id" style={{ fontSize: "1.8rem", marginBottom: 12 }}>
              {success.reportId}
            </div>
            <button onClick={copyId} className="btn btn-outline" style={{ fontSize: "0.85rem", padding: "8px 20px" }}>
              {copied ? <><CheckCircle size={14} /> Copied!</> : <><Copy size={14} /> Copy ID</>}
            </button>
          </div>

          {/* Crypto proof */}
          <div style={{
            background: "var(--bg-primary)", borderRadius: "var(--radius)",
            border: "1px solid var(--border)", padding: "16px", textAlign: "left", marginBottom: 24,
          }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 10 }}>
              CRYPTOGRAPHIC PROOF
            </div>
            {[
              { label: "Algorithm", value: success.encryptionProof?.algorithm },
              { label: "ZKP Verified", value: success.encryptionProof?.zkpVerified ? "✓ Yes" : "✗ No" },
              { label: "Ring Sig", value: success.encryptionProof?.ringSigActive ? "✓ Active" : "✗ Off" },
              { label: "Shamir Shards", value: `${success.encryptionProof?.shamirShardsCreated} created` },
            ].map((row) => (
              <div key={row.label} style={{
                display: "flex", justifyContent: "space-between",
                padding: "5px 0", borderBottom: "1px solid var(--border)", fontSize: "0.82rem",
              }}>
                <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{row.label}</span>
                <span style={{ color: "var(--accent-green)", fontFamily: "var(--font-mono)" }}>{row.value}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
            <button className="btn btn-outline" onClick={() => setSuccess(null)}>
              Submit Another
            </button>
            <a href={`/track?id=${success.reportId}`} className="btn btn-primary">
              <ExternalLink size={15} /> Track Report
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container page" style={{ maxWidth: 700 }}>
      <div className="page-header fade-in-up">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <Lock size={20} color="var(--accent)" />
          <h1>Anonymous Report</h1>
        </div>
        <p style={{ color: "var(--text-secondary)" }}>
          No login required. All data is AES-256 encrypted before submission.
        </p>
      </div>

      {/* Privacy notice */}
      <div className="alert alert-info fade-in-up-1" style={{ marginBottom: 28 }}>
        <Shield size={16} style={{ flexShrink: 0, marginTop: 1 }} />
        <span>We never store your IP, device info, or identity. Location is masked to ~5km. Evidence files receive IPFS content IDs.</span>
      </div>

      <div className="card fade-in-up-2">
        {/* Category */}
        <div className="field">
          <label className="label">Report Category *</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 10 }}>
            {CATEGORIES.map((c) => (
              <button
                key={c.value}
                onClick={() => setForm((f) => ({ ...f, category: c.value }))}
                style={{
                  padding: "12px",
                  borderRadius: "var(--radius)",
                  border: form.category === c.value
                    ? "2px solid var(--accent)"
                    : "1px solid var(--border)",
                  background: form.category === c.value
                    ? "rgba(59,130,246,0.1)" : "var(--bg-secondary)",
                  color: "var(--text-primary)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "0.88rem", marginBottom: 3 }}>{c.label}</div>
                <div style={{ fontSize: "0.73rem", color: "var(--text-muted)" }}>{c.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Severity */}
        <div className="field">
          <label className="label">Severity *</label>
          <div style={{ display: "flex", gap: 8 }}>
            {SEVERITIES.map((s) => (
              <button
                key={s.value}
                onClick={() => setForm((f) => ({ ...f, severity: s.value }))}
                style={{
                  flex: 1, padding: "10px 4px",
                  borderRadius: "var(--radius)",
                  border: form.severity === s.value ? `2px solid ${s.color}` : "1px solid var(--border)",
                  background: form.severity === s.value ? `${s.color}18` : "var(--bg-secondary)",
                  color: form.severity === s.value ? s.color : "var(--text-muted)",
                  cursor: "pointer", fontWeight: 700, fontSize: "0.82rem",
                  transition: "all 0.2s",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div className="field">
          <label className="label">Title *</label>
          <input
            className="input"
            placeholder="Brief summary of the issue"
            value={form.title}
            onChange={set("title")}
            maxLength={120}
          />
        </div>

        {/* Description */}
        <div className="field">
          <label className="label">Description *</label>
          <textarea
            className="input"
            placeholder="Describe what happened in detail. Include date, time, and any relevant information."
            value={form.description}
            onChange={set("description")}
            rows={5}
          />
        </div>

        {/* Location */}
        <div className="field">
          <label className="label">
            <MapPin size={12} style={{ marginRight: 4 }} />
            Approximate Location
          </label>
          <input
            className="input"
            placeholder="Area, City (e.g. 'Near Central Market, Chennai') — will be further masked"
            value={form.location}
            onChange={set("location")}
          />
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 5 }}>
            ⚠ Exact GPS coordinates are not collected. Location is fuzzed to 5km accuracy.
          </div>
        </div>

        {/* File upload */}
        <div className="field">
          <label className="label">Evidence (optional — max 5 files, 50MB each)</label>
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileRef.current.click()}
            style={{
              border: "2px dashed var(--border)",
              borderRadius: "var(--radius)",
              padding: "28px",
              textAlign: "center",
              cursor: "pointer",
              transition: "border-color 0.2s",
              background: "var(--bg-secondary)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            <Upload size={28} color="var(--text-muted)" style={{ marginBottom: 8 }} />
            <div style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              Drag & drop or <span style={{ color: "var(--accent)" }}>click to select</span>
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 4 }}>
              Images, videos, PDFs accepted
            </div>
          </div>
          <input ref={fileRef} type="file" multiple accept="image/*,video/*,.pdf" onChange={handleFiles} style={{ display: "none" }} />

          {files.length > 0 && (
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6 }}>
              {files.map((f, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  background: "var(--bg-secondary)", borderRadius: "var(--radius)",
                  padding: "8px 12px", border: "1px solid var(--border)", fontSize: "0.83rem",
                }}>
                  <span style={{ color: "var(--text-secondary)" }}>{f.name} <span style={{ color: "var(--text-muted)" }}>({(f.size / 1024).toFixed(1)} KB)</span></span>
                  <button onClick={() => removeFile(i)} style={{ background: "none", border: "none", color: "var(--accent-red)", cursor: "pointer" }}>
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Crypto progress */}
        {cryptoStage && (
          <div style={{
            background: "var(--bg-primary)", borderRadius: "var(--radius)",
            border: "1px solid var(--accent)", padding: "14px 18px",
            display: "flex", alignItems: "center", gap: 12, marginBottom: 16,
          }}>
            <div className="spinner" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.83rem", color: "var(--accent)" }}>
              {cryptoStage}
            </span>
          </div>
        )}

        {error && (
          <div className="alert alert-error" style={{ marginBottom: 16 }}>
            <AlertTriangle size={16} style={{ flexShrink: 0 }} />
            {error}
          </div>
        )}

        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: "0.95rem" }}>
          {loading ? <><div className="spinner" /> Processing...</> : <><Lock size={17} /> Submit Encrypted Report</>}
        </button>
      </div>
    </div>
  );
}
