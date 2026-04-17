import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ReportForm from "./pages/ReportForm";
import TrackReport from "./pages/TrackReport";
import AdminDashboard from "./pages/AdminDashboard";

function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      padding: "24px",
      textAlign: "center",
      color: "var(--text-muted)",
      fontSize: "0.8rem",
      fontFamily: "var(--font-mono)",
    }}>
      <span>🛡️ Digital Armor · AES-256 · ZKP · Ring Signatures · Shamir 3-of-5</span>
      <br />
      <span style={{ fontSize: "0.72rem", marginTop: 4, display: "block" }}>
        All reports are encrypted. No identity data stored. Location masked to ~5km.
      </span>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"       element={<Home />} />
          <Route path="/report" element={<ReportForm />} />
          <Route path="/track"  element={<TrackReport />} />
          <Route path="/admin"  element={<AdminDashboard />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
