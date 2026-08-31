import React from "react";
import { Radar } from "lucide-react";
import { AI_HOTSPOTS, RISK_STYLE } from "../data/constants.js";

export default function AiRiskMap() {
  return (
    <div className="card p-5 mb-6">
      <div className="flex items-center gap-2 mb-1">
        <Radar size={16} color="var(--primary)" />
        <h3 className="disp text-lg" style={{ color: "var(--ink)" }}>AI-predicted disease hotspots</h3>
      </div>
      <p className="text-xs mb-4" style={{ color: "var(--ink-soft)" }}>
        Modelled from symptom reports, weather patterns &amp; historical outbreak trends — updates as new reports come in
      </p>
      <div style={{
        position: "relative", height: 220, borderRadius: 14, overflow: "hidden",
        background: "linear-gradient(135deg, #E4E7D4 0%, #D7DEC4 55%, #CBD6BC 100%)",
        border: "1px solid var(--border)",
      }}>
        {AI_HOTSPOTS.map((h) => {
          const s = RISK_STYLE[h.risk];
          const size = h.risk === "Outbreak" ? 18 : h.risk === "High" ? 15 : h.risk === "Medium" ? 12 : 9;
          return (
            <div key={h.id} title={`${h.name}: ${h.disease} (${h.confidence}% AI confidence)`}
              style={{ position: "absolute", top: h.top, left: h.left, transform: "translate(-50%,-50%)", textAlign: "center" }}>
              <div style={{
                width: size, height: size, borderRadius: "50%", background: s.bg, margin: "0 auto",
                "--ring-color": s.ring, animation: h.risk === "Outbreak" || h.risk === "High" ? "pulseRing 1.6s infinite" : "none",
              }} />
              <p style={{ fontSize: 10, fontWeight: 600, color: "var(--ink)", marginTop: 4, whiteSpace: "nowrap" }}>{h.name}</p>
              <p style={{ fontSize: 9, color: s.text, fontWeight: 600 }}>{h.confidence}%</p>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3 mt-4">
        {Object.entries(RISK_STYLE).map(([k, s]) => (
          <span key={k} className="flex items-center gap-1 text-xs" style={{ color: "var(--ink-soft)" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: s.bg, display: "inline-block" }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
