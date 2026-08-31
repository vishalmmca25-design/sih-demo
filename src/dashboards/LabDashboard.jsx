import React from "react";
import TopBar from "../components/TopBar.jsx";
import AiRiskMap from "../components/AiRiskMap.jsx";

export default function LabDashboard({ onLogout }) {
  const samples = [
    { id: 1, animal: "Shyama · buffalo", test: "LSD PCR test", status: "Testing" },
    { id: 2, animal: "Kalu · goat", test: "Blood panel", status: "Received" },
    { id: 3, animal: "Nandi · cow", test: "Skin swab culture", status: "Result ready" },
  ];
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopBar title="Lab Technician" subtitle="District veterinary laboratory" onLogout={onLogout} />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <AiRiskMap />
        <h3 className="disp text-lg mb-3" style={{ color: "var(--ink)" }}>Sample intake</h3>
        <div className="grid gap-2">
          {samples.map((s) => (
            <div key={s.id} className="card p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>{s.animal}</p>
                <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{s.test}</p>
              </div>
              <span className="badge" style={{
                background: s.status === "Result ready" ? "#DCEEE3" : s.status === "Testing" ? "var(--amber-soft)" : "var(--bg)",
                color: s.status === "Result ready" ? "var(--primary)" : s.status === "Testing" ? "var(--amber)" : "var(--ink-soft)",
              }}>{s.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
