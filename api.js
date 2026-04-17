/**
 * API Utility — wraps all backend calls
 */

const BASE_URL = "/api";
const ADMIN_SECRET = "admin_digital_armor_2024"; // In production: env var / secure input

/** Submit a new anonymous report */
export async function submitReport(formData) {
  const res = await fetch(`${BASE_URL}/report`, {
    method: "POST",
    body: formData, // multipart/form-data
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Submission failed");
  }
  return res.json();
}

/** Track a report by ID */
export async function trackReport(reportId) {
  const res = await fetch(`${BASE_URL}/report/${reportId}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Report not found");
  }
  return res.json();
}

/** Admin: fetch all reports */
export async function adminGetReports(filters = {}) {
  const params = new URLSearchParams(filters).toString();
  const res = await fetch(`${BASE_URL}/admin/reports?${params}`, {
    headers: { Authorization: `Bearer ${ADMIN_SECRET}` },
  });
  if (!res.ok) throw new Error("Unauthorized or server error");
  return res.json();
}

/** Admin: update report status */
export async function adminUpdateReport(reportId, { status, adminNotes }) {
  const res = await fetch(`${BASE_URL}/admin/report/${reportId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ADMIN_SECRET}`,
    },
    body: JSON.stringify({ status, adminNotes }),
  });
  if (!res.ok) throw new Error("Update failed");
  return res.json();
}

/** Admin: get stats */
export async function adminGetStats() {
  const res = await fetch(`${BASE_URL}/admin/stats`, {
    headers: { Authorization: `Bearer ${ADMIN_SECRET}` },
  });
  if (!res.ok) throw new Error("Stats fetch failed");
  return res.json();
}
