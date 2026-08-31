import React from "react";
import TopBar from "../components/TopBar.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import AiAdvisoryCard from "../components/AiAdvisoryCard.jsx";
import AiRiskMap from "../components/AiRiskMap.jsx";
import { pickHotspotFor } from "../data/constants.js";

export default function FieldWorkerDashboard({ reports, onLogout }) {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopBar title="Field Worker" subtitle="Rampur block · 3 villages assigned" onLogout={onLogout} />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <AiAdvisoryCard hotspot={pickHotspotFor("Rampur")} />
        <AiRiskMap />
        <h3 className="disp text-lg mb-3" style={{ color: "var(--ink)" }}>Reports awaiting vet review</h3>
        <div className="grid gap-2">
          {reports.map((r) => (
            <div key={r.id} className="card p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>{r.animalName} · {r.village}</p>
                <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{r.symptom}</p>
              </div>
              <StatusBadge status={r.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
