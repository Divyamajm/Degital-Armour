import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search, CheckCircle, Clock, AlertTriangle, XCircle,
  Shield, MapPin, FileText, Lock
} from "lucide-react";
import { trackReport } from "../utils/api";

const statusConfig = {
  pending:       { label: "Pending",       icon: <Clock size={16} />,         cls: "badge-pending",       dotCls: "dot-amber" },
  investigating: { label: "Investigating", icon: <Search size={16} />,        cls: "badge-investigating", dotCls: "dot-blue" },
  resolved:      { label: "Resolved",      icon: <CheckCircle size={16} />,   cls: "badge-resolved",      dotCls: "dot-green" },
  dismissed:     { label: "Dismissed",     icon: <XCircle size={16} />,       cls: "badge-dismissed",     dotCls: "dot-red" },
};

function Timeline({ history }) {
  return (
    <div style={{ position: "relative", paddingLeft: 24 }}>
      <div style={{
        position: "absolute", left: 8, top: 8, bottom: 0,
        width: 2, background: "var(--border)",
      }} />
      {history.map((h, i) => {
        const cfg = statusConfig[h.status] || {};
        return (
          <div key={i} style={{ position: "relative", marginBottom: 20 }}>
            <div style={{
              position: "absolute", left: -20, top: 2,
              width: 12, height: 12, borderRadius: "50%",
              background: i === 0 ? "var(--accent)" : "var(--border)",
              border: "2px solid var(--bg-secondary)",
            }} />
            <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 2 }}>
              {new Date(h.changedAt).toLocaleString()}
            </div>
            <span className={`badge ${cfg.cls}`} style={{ marginBottom: 4 }}>
              {cfg.icon} {cfg.label || h.status}
            </span>
            {h.note && (
              <div style={{ fontSize: "0.83rem", color: "var(--text-secondary)", marginTop: 4 }}>{h.note}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function TrackReport() {
  const [params] = useSearchParams();
  const [id, setId] = useState(params.get("id") || "");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (params.get("id")) handleSearch(params.get("id"));
    // eslint-disable-next-line
  }, []);

  const handleSearch = async (searchId) => {
    const target = (searchId || id).trim().toUpperCase();
    if (!target) { setError("Enter a Report ID"); return; }
    setError(""); setLoading(true); setReport(null);
    try {
      const data = await trackReport(target);
      setReport(data.report);
    } catch (err) {
      setError(err.message || "Report not found");
    } finally {
      setLoading(false);
    }
  };

  const cfg = report ? (statusConfig[report.status] || {}) : null;

  return (
    <div className="container page" style={{ maxWidth: 700 }}>
      <div className="page-header fade-in-up">
        <h1>Track Your Report</h1>
        <p style={{ color: "var(--text-secondary)" }}>Enter your Report ID to check status updates.</p>
      </div>

      {/* Search box */}
      <div className="card fade-in-up-1" style={{ marginBottom: 28 }}>
        <label className="label">Report ID</label>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            className="input"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.06em", fontSize: "1.05rem" }}
            placeholder="DA-XXXX-XXXX"
            value={id}
            onChange={(e) => setId(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button className="btn btn-primary" onClick={() => handleSearch()} disabled={loading} style={{ flexShrink: 0 }}>
            {loading ? <div className="spinner" /> : <><Search size={16} /> Search</>}
          </button>
        </div>
        {error && (
          <div className="alert alert-error" style={{ marginTop: 14 }}>
            <AlertTriangle size={16} style={{ flexShrink: 0 }} /> {error}
          </div>
        )}
      </div>

      {/* Result */}
      {report && (
        <div className="fade-in-up">
          {/* Header */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
              <div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 4 }}>REPORT ID</div>
                <div className="report-id">{report.reportId}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span className={`badge ${cfg.cls}`} style={{ fontSize: "0.8rem", padding: "6px 14px" }}>
                  <span className={`status-dot ${cfg.dotCls}`} /> {cfg.label}
                </span>
              </div>
            </div>

            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: 10 }}>{report.title}</h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: 16 }}>
              {report.description}
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <span className={`badge badge-${report.category}`}>
                {report.category}
              </span>
              <span className="badge" style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                {report.severity} severity
              </span>
              {report.evidenceCount > 0 && (
                <span className="badge" style={{ background: "var(--bg-secondary)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                  <FileText size={11} /> {report.evidenceCount} file{report.evidenceCount > 1 ? "s" : ""}
                </span>
              )}
            </div>
          </div>

          {/* Meta */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div className="card" style={{ padding: "16px" }}>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 6 }}>SUBMITTED</div>
              <div style={{ fontSize: "0.9rem" }}>{new Date(report.submittedAt).toLocaleString()}</div>
            </div>
            <div className="card" style={{ padding: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 6 }}>
                <MapPin size={11} /> REGION (MASKED)
              </div>
              <div style={{ fontSize: "0.9rem" }}>{report.approximateRegion}</div>
            </div>
          </div>

          {/* Security proof */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <Lock size={16} color="var(--accent-green)" />
              <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>Security Verification</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: "Encrypted",        ok: report.securityProof?.encrypted },
                { label: "ZKP Verified",     ok: report.securityProof?.zkpVerified },
                { label: "Ring Sig Present", ok: report.securityProof?.ringSigPresent },
                { label: "Shamir Shards",    ok: report.securityProof?.shamirShardsStored > 0, value: `${report.securityProof?.shamirShardsStored} shards` },
              ].map((p) => (
                <div key={p.label} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "8px 12px", borderRadius: "var(--radius)",
                  background: "var(--bg-secondary)", border: "1px solid var(--border)",
                  fontSize: "0.8rem",
                }}>
                  <CheckCircle size={14} color={p.ok ? "var(--accent-green)" : "var(--text-muted)"} />
                  <span style={{ color: "var(--text-secondary)" }}>{p.label}</span>
                  {p.value && <span style={{ marginLeft: "auto", fontFamily: "var(--font-mono)", color: "var(--accent)", fontSize: "0.75rem" }}>{p.value}</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Admin notes */}
          {report.adminNotes && (
            <div className="card alert-info" style={{ marginBottom: 16, padding: "16px" }}>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 6 }}>
                <Shield size={11} style={{ marginRight: 4 }} />ADMIN NOTE
              </div>
              <p style={{ fontSize: "0.88rem" }}>{report.adminNotes}</p>
            </div>
          )}

          {/* Timeline */}
          <div className="card">
            <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: 16 }}>Status Timeline</div>
            <Timeline history={[...(report.statusHistory || [])].reverse()} />
          </div>
        </div>
      )}
    </div>
  );
}
