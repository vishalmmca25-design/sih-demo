import React from "react";
import TopBar from "../components/TopBar.jsx";
import AiRiskMap from "../components/AiRiskMap.jsx";
import { RISK_STYLE } from "../data/constants.js";

export default function OfficerDashboard({ onLogout }) {
  const zones = [
    { zone: "Rampur", cases: 12, risk: "High" },
    { zone: "Haripur", cases: 4, risk: "Medium" },
    { zone: "Teghra", cases: 1, risk: "Low" },
  ];
  const style = { High: RISK_STYLE.Outbreak, Medium: RISK_STYLE.High, Low: RISK_STYLE.Low };
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopBar title="Government Officer" subtitle="Begusarai district" onLogout={onLogout} />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="card p-4 text-center"><p className="disp text-2xl" style={{ color: "var(--primary)" }}>17</p><p className="text-xs" style={{ color: "var(--ink-soft)" }}>Active cases</p></div>
          <div className="card p-4 text-center"><p className="disp text-2xl" style={{ color: "var(--danger)" }}>1</p><p className="text-xs" style={{ color: "var(--ink-soft)" }}>Confirmed hotspot</p></div>
          <div className="card p-4 text-center"><p className="disp text-2xl" style={{ color: "var(--primary)" }}>78%</p><p className="text-xs" style={{ color: "var(--ink-soft)" }}>Vaccination coverage</p></div>
        </div>
        <AiRiskMap />
        <h3 className="disp text-lg mb-3" style={{ color: "var(--ink)" }}>Zone-wise risk</h3>
        <div className="grid gap-2">
          {zones.map((z) => (
            <div key={z.zone} className="card p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>{z.zone}</p>
                <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{z.cases} reported cases</p>
              </div>
              <span className="badge" style={{ background: style[z.risk].ring, color: style[z.risk].text }}>{z.risk} risk</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
