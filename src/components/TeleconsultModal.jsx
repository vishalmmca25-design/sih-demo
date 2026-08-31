import React, { useState, useEffect } from "react";
import { User, Mic, Video, PhoneOff } from "lucide-react";

export default function TeleconsultModal({ personName, personRole, onClose }) {
  const [status, setStatus] = useState("Connecting…");
  useEffect(() => {
    const t = setTimeout(() => setStatus("Connected"), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(10,15,12,0.92)" }} className="flex flex-col items-center justify-center px-6 z-50">
      <div style={{
        width: "100%", maxWidth: 420, height: 320, borderRadius: 20,
        background: "linear-gradient(160deg, #223528 0%, #16231B 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative",
      }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--accent-soft)" }} className="flex items-center justify-center mb-4">
          <User size={32} color="var(--primary)" />
        </div>
        <p className="disp text-lg text-white">{personName}</p>
        <p className="text-xs" style={{ color: "#B9C4BB" }}>{personRole}</p>
        <p className="text-xs mt-3 px-3 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.1)", color: "#DCE5DE" }}>{status}</p>
        {status === "Connected" && (
          <p className="text-xs mt-3" style={{ color: "#9FB0A6" }}>Reviewing symptom photos &amp; report…</p>
        )}
      </div>
      <div className="flex items-center gap-4 mt-6">
        <button className="btn" style={{ background: "rgba(255,255,255,0.12)", color: "#fff" }}><Mic size={16} /></button>
        <button onClick={onClose} className="btn" style={{ background: "var(--danger)", color: "#fff", borderRadius: 999, padding: "10px 22px" }}>
          <PhoneOff size={16} /> End call
        </button>
        <button className="btn" style={{ background: "rgba(255,255,255,0.12)", color: "#fff" }}><Video size={16} /></button>
      </div>
    </div>
  );
}
