import React, { useState, useEffect, useCallback } from "react";
import {
  Shield, RefreshCw, Filter, ChevronDown, Eye,
  CheckCircle, Clock, Search, XCircle, AlertTriangle,
  Lock, FileText, X
} from "lucide-react";
import { adminGetReports, adminGetStats, adminUpdateReport } from "../utils/api";

const STATUS_OPTIONS = ["pending", "investigating", "resolved", "dismissed"];
const CATEGORY_OPTIONS = ["civic", "corruption", "crime", "emergency"];

const statusConfig = {
  pending:       { cls: "badge-pending",       label: "Pending",       icon: <Clock size={12} /> },
  investigating: { cls: "badge-investigating", label: "Investigating", icon: <Search size={12} /> },
  resolved:      { cls: "badge-resolved",      label: "Resolved",      icon: <CheckCircle size={12} /> },
  dismissed:     { cls: "badge-dismissed",     label: "Dismissed",     icon: <XCircle size={12} /> },
};

const severityColor = { low: "#94a3b8", medium: "#f59e0b", high: "#ef4444", critical: "#dc2626" };

function StatCard({ label, value, color }) {
  return (
    <div className="card" style={{ padding: "20px 24px" }}>
      <div style={{ fontSize: "2rem", fontWeight: 800, color: color || "var(--accent)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
        {value ?? "—"}
      </div>
      <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--font-mono)" }}>
        {label}
      </div>
    </div>
  );
}

function ReportModal({ report, onClose, onUpdate }) {
  const [status, setStatus] = useState(report.status);
  const [notes, setNotes] = useState(report.adminNotes || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await adminUpdateReport(report.reportId, { status, adminNotes: notes });
      setSaved(true);
      setTimeout(() => { setSaved(false); onUpdate(); onClose(); }, 900);
    } catch (e) {
      alert("Update failed: " + e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 999,
      background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 16,
    }} onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-card)", border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)", width: "100%", maxWidth: 620,
          maxHeight: "90vh", overflowY: "auto",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
      >
        {/* Modal header */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "20px 24px", borderBottom: "1px solid var(--border)",
        }}>
          <div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 3 }}>REPORT</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "var(--accent)", fontSize: "1.1rem" }}>
              {report.reportId}
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: "24px" }}>
          {/* Title & Description */}
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 8 }}>{report.title}</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: 16 }}>
            {report.description}
          </p>

          {/* Meta grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
            {[
              { label: "Category", value: report.category },
              { label: "Severity",  value: report.severity, color: severityColor[report.severity] },
              { label: "Region",    value: report.approximateRegion },
            ].map((m) => (
              <div key={m.label} style={{
                background: "var(--bg-secondary)", borderRadius: "var(--radius)",
                border: "1px solid var(--border)", padding: "10px 12px",
              }}>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 3 }}>{m.label}</div>
                <div style={{ fontSize: "0.85rem", fontWeight: 600, color: m.color || "var(--text-primary)" }}>{m.value}</div>
              </div>
            ))}
          </div>

          {/* Location */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>REPORTED LOCATION (MASKED)</div>
            <div style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>{report.location || "Not specified"}</div>
          </div>

          {/* Evidence */}
          {report.evidenceFiles?.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
                EVIDENCE FILES ({report.evidenceFiles.length})
              </div>
              {report.evidenceFiles.map((f, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 12px", borderRadius: "var(--radius)",
                  background: "var(--bg-secondary)", border: "1px solid var(--border)",
                  marginBottom: 6, fontSize: "0.8rem",
                }}>
                  <FileText size={14} color="var(--accent)" />
                  <span style={{ color: "var(--text-secondary)", flex: 1 }}>{f.filename}</span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)" }}>
                    {f.cid?.slice(0, 16)}…
                  </span>
                  <a
                    href={`/uploads/${f.filename}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "var(--accent)", fontSize: "0.75rem" }}
                  >
                    View
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Crypto info */}
          <div style={{
            background: "var(--bg-primary)", borderRadius: "var(--radius)",
            border: "1px solid var(--border)", padding: "12px 14px", marginBottom: 20,
          }}>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
              <Lock size={10} style={{ marginRight: 4 }} />CRYPTO METADATA
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {[
                { k: "ZKP Hash", v: report.crypto?.zkpHash?.slice(0, 30) + "…" },
                { k: "Ring Sig", v: report.crypto?.ringSig?.slice(0, 30) + "…" },
                { k: "Shamir Shards", v: `${report.crypto?.shamirShards?.length} of 5` },
              ].map((row) => (
                <div key={row.k} style={{ display: "flex", gap: 12, fontSize: "0.75rem" }}>
                  <span style={{ color: "var(--text-muted)", width: 100, flexShrink: 0, fontFamily: "var(--font-mono)" }}>{row.k}</span>
                  <span style={{ color: "var(--accent-green)", fontFamily: "var(--font-mono)", wordBreak: "break-all" }}>{row.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Status update */}
          <div style={{ marginBottom: 16 }}>
            <label className="label">Update Status</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
              {STATUS_OPTIONS.map((s) => {
                const cfg = statusConfig[s];
                return (
                  <button
                    key={s}
                    onClick={() => setStatus(s)}
                    className={`badge ${cfg.cls}`}
                    style={{
                      cursor: "pointer", padding: "9px 4px",
                      border: status === s ? "2px solid currentColor" : "1px solid transparent",
                      background: status === s ? undefined : "var(--bg-secondary)",
                      opacity: status === s ? 1 : 0.5,
                      fontSize: "0.75rem", justifyContent: "center",
                    }}
                  >
                    {cfg.icon} {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Admin notes */}
          <div style={{ marginBottom: 20 }}>
            <label className="label">Admin Notes (visible to reporter)</label>
            <textarea
              className="input"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add notes for the reporter (optional)"
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={saving}
            style={{ width: "100%", justifyContent: "center" }}
          >
            {saved ? <><CheckCircle size={16} /> Saved!</> : saving ? <><div className="spinner" /> Saving…</> : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ status: "", category: "" });
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const [rData, sData] = await Promise.all([
        adminGetReports(Object.fromEntries(Object.entries(filters).filter(([, v]) => v))),
        adminGetStats(),
      ]);
      setReports(rData.reports);
      setStats(sData.stats);
    } catch (e) {
      setError(e.message || "Failed to load. Check backend & admin secret.");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="container page">
      {/* Header */}
      <div className="page-header fade-in-up" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <Shield size={22} color="var(--accent)" />
            <h1>Admin Dashboard</h1>
          </div>
          <p style={{ color: "var(--text-secondary)" }}>Secure report management. All data decrypted in-memory only.</p>
        </div>
        <button className="btn btn-outline" onClick={load} disabled={loading} style={{ padding: "10px 18px", fontSize: "0.85rem" }}>
          <RefreshCw size={15} style={{ animation: loading ? "spinSlow 0.8s linear infinite" : "none" }} /> Refresh
        </button>
      </div>

      {error && (
        <div className="alert alert-error fade-in-up" style={{ marginBottom: 24 }}>
          <AlertTriangle size={16} style={{ flexShrink: 0 }} />
          {error} — Make sure the backend is running on port 5000.
        </div>
      )}

      {/* Stats */}
      {stats && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14, marginBottom: 28 }} className="fade-in-up-1">
          <StatCard label="Total Reports" value={stats.total} color="var(--text-primary)" />
          <StatCard label="Pending" value={stats.byStatus.pending} color="var(--accent-amber)" />
          <StatCard label="Investigating" value={stats.byStatus.investigating} color="var(--accent)" />
          <StatCard label="Resolved" value={stats.byStatus.resolved} color="var(--accent-green)" />
          <StatCard label="Dismissed" value={stats.byStatus.dismissed} color="var(--accent-red)" />
        </div>
      )}

      {/* Filters */}
      <div className="card fade-in-up-2" style={{ marginBottom: 20, display: "flex", gap: 12, flexWrap: "wrap", padding: "16px 20px", alignItems: "center" }}>
        <Filter size={15} color="var(--text-muted)" />
        <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>FILTER:</span>
        <select className="input" style={{ width: "auto", flex: 1, minWidth: 140 }}
          value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
          <option value="">All Statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select className="input" style={{ width: "auto", flex: 1, minWidth: 140 }}
          value={filters.category} onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}>
          <option value="">All Categories</option>
          {CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {(filters.status || filters.category) && (
          <button className="btn btn-outline" style={{ padding: "8px 14px", fontSize: "0.8rem" }}
            onClick={() => setFilters({ status: "", category: "" })}>
            <X size={13} /> Clear
          </button>
        )}
      </div>

      {/* Reports table */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
          <div className="spinner" style={{ width: 32, height: 32, borderWidth: 3, margin: "0 auto 16px" }} />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>Decrypting reports…</div>
        </div>
      ) : reports.length === 0 ? (
        <div className="card" style={{ textAlign: "center", padding: "48px", color: "var(--text-muted)" }}>
          <FileText size={32} style={{ marginBottom: 12, opacity: 0.4 }} />
          <div>No reports found.</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }} className="fade-in-up-3">
          {reports.map((r) => {
            const cfg = statusConfig[r.status] || {};
            return (
              <div
                key={r.reportId}
                className="card"
                style={{ cursor: "pointer", display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}
                onClick={() => setSelected(r)}
              >
                {/* ID */}
                <div style={{ minWidth: 120 }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: 2 }}>ID</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--accent)", fontWeight: 700 }}>{r.reportId}</div>
                </div>

                {/* Title */}
                <div style={{ flex: 1, minWidth: 180 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: 3 }}>{r.title}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                    {r.approximateRegion} · {new Date(r.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {/* Badges */}
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                  <span className={`badge badge-${r.category}`}>{r.category}</span>
                  <span style={{ fontSize: "0.75rem", fontWeight: 600, color: severityColor[r.severity] }}>
                    {r.severity}
                  </span>
                  <span className={`badge ${cfg.cls}`}>
                    {cfg.icon} {cfg.label}
                  </span>
                  {r.evidenceCount > 0 && (
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                      {r.evidenceCount} file{r.evidenceCount > 1 ? "s" : ""}
                    </span>
                  )}
                </div>

                <Eye size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {selected && (
        <ReportModal
          report={selected}
          onClose={() => setSelected(null)}
          onUpdate={load}
        />
      )}
    </div>
  );
}
