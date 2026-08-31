import React from "react";
import { Radar, CheckCircle2, XCircle } from "lucide-react";
import { RISK_STYLE, getGuidance } from "../data/constants.js";

export default function AiAdvisoryCard({ hotspot }) {
  const guidance = getGuidance(hotspot.disease);
  const s = RISK_STYLE[hotspot.risk];
  return (
    <div className="card p-5 mb-6">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
        <div className="flex items-center gap-2">
          <Radar size={16} color="var(--primary)" />
          <h3 className="disp text-lg" style={{ color: "var(--ink)" }}>AI advisory for your area</h3>
        </div>
        <span className="badge" style={{ background: s.ring, color: s.text }}>{s.label} · {hotspot.confidence}% confidence</span>
      </div>
      <p className="text-xs mb-4" style={{ color: "var(--ink-soft)" }}>
        {hotspot.name} · {hotspot.disease} — generated from nearby symptom reports, weather and past outbreak trends
      </p>
      <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div>
          <p className="text-xs font-semibold mb-2" style={{ color: "var(--primary)" }}>DO</p>
          <div className="grid gap-2">
            {guidance.dos.map((d, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 size={14} color="var(--primary)" style={{ marginTop: 2, flexShrink: 0 }} />
                <p className="text-xs" style={{ color: "var(--ink)" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold mb-2" style={{ color: "var(--danger)" }}>DON'T</p>
          <div className="grid gap-2">
            {guidance.donts.map((d, i) => (
              <div key={i} className="flex items-start gap-2">
                <XCircle size={14} color="var(--danger)" style={{ marginTop: 2, flexShrink: 0 }} />
                <p className="text-xs" style={{ color: "var(--ink)" }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
