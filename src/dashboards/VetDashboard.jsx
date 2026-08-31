import React, { useState } from "react";
import { Video, Pill } from "lucide-react";
import TopBar from "../components/TopBar.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import AiRiskMap from "../components/AiRiskMap.jsx";
import TeleconsultModal from "../components/TeleconsultModal.jsx";
import PrescriptionModal from "../components/PrescriptionModal.jsx";
import { DISEASE_OPTIONS } from "../data/constants.js";

export default function VetDashboard({ reports, setReports, onLogout }) {
  const [activeCase, setActiveCase] = useState(null);
  const [callOpen, setCallOpen] = useState(false);
  const [rxOpen, setRxOpen] = useState(false);

  const assignVet = (id) => setReports((rs) => rs.map((r) => (r.id === id ? { ...r, status: "Vet assigned" } : r)));
  const savePrescription = (id, prescription) =>
    setReports((rs) => rs.map((r) => (r.id === id ? { ...r, status: "Treated", prescription } : r)));

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopBar title="Veterinarian" subtitle="Dr. Meera Singh · on duty" onLogout={onLogout} />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="card p-4 text-center"><p className="disp text-2xl" style={{ color: "var(--primary)" }}>{reports.length}</p><p className="text-xs" style={{ color: "var(--ink-soft)" }}>Open cases</p></div>
          <div className="card p-4 text-center"><p className="disp text-2xl" style={{ color: "var(--danger)" }}>1</p><p className="text-xs" style={{ color: "var(--ink-soft)" }}>Outbreak-suspected</p></div>
          <div className="card p-4 text-center"><p className="disp text-2xl" style={{ color: "var(--amber)" }}>42m</p><p className="text-xs" style={{ color: "var(--ink-soft)" }}>Avg response</p></div>
        </div>

        <AiRiskMap />

        <h3 className="disp text-lg mb-3" style={{ color: "var(--ink)" }}>Case queue</h3>
        <div className="grid gap-2">
          {reports.length === 0 && <p className="text-sm" style={{ color: "var(--ink-soft)" }}>No cases yet — reports submitted by farmers will appear here.</p>}
          {reports.map((r) => (
            <div key={r.id} className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>{r.animalName} {r.breed ? `(${r.breed})` : ""} · {r.farmerName}</p>
                  <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{r.symptom} {r.disease && r.disease !== DISEASE_OPTIONS[0] ? `· suspected: ${r.disease}` : ""}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
              <div className="flex gap-2 flex-wrap">
                {r.status === "Pending AI triage" && (
                  <button className="btn btn-ghost" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => assignVet(r.id)}>Assign to me</button>
                )}
                <button className="btn btn-ghost" style={{ padding: "6px 12px", fontSize: 12 }}
                  onClick={() => { setActiveCase(r); setCallOpen(true); }}>
                  <Video size={13} /> Video call
                </button>
                <button className="btn btn-accent" style={{ padding: "6px 12px", fontSize: 12 }} disabled={r.status === "Treated"}
                  onClick={() => { setActiveCase(r); setRxOpen(true); }}>
                  <Pill size={13} /> Prescribe
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {callOpen && <TeleconsultModal personName={activeCase?.farmerName || "Farmer"} personRole="Farmer · awaiting diagnosis" onClose={() => setCallOpen(false)} />}
      {rxOpen && activeCase && (
        <PrescriptionModal caseData={activeCase} onClose={() => setRxOpen(false)} onSave={(rx) => savePrescription(activeCase.id, rx)} />
      )}
    </div>
  );
}
