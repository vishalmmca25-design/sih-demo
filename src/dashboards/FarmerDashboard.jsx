import React, { useState } from "react";
import { User, Video, AlertTriangle, PawPrint, Pill } from "lucide-react";
import TopBar from "../components/TopBar.jsx";
import StatusBadge from "../components/StatusBadge.jsx";
import AiAdvisoryCard from "../components/AiAdvisoryCard.jsx";
import AiRiskMap from "../components/AiRiskMap.jsx";
import ReportModal from "../components/ReportModal.jsx";
import TeleconsultModal from "../components/TeleconsultModal.jsx";
import { pickHotspotFor } from "../data/constants.js";

export default function FarmerDashboard({ farmer, animals, reports, setReports, onLogout }) {
  const [showModal, setShowModal] = useState(false);
  const [callOpen, setCallOpen] = useState(false);
  const myReports = reports.filter((r) => r.farmerName === farmer.name);

  const submitReport = (animalId, disease, symptom, fileName) => {
    const animal = animals.find((a) => a.id == animalId);
    setReports((r) => [
      {
        id: Date.now(), farmerName: farmer.name, village: farmer.subDistrict, animalName: animal?.name,
        breed: animal?.breed, disease, symptom, fileName, status: "Pending AI triage", prescription: null, date: "Today",
      },
      ...r,
    ]);
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <TopBar title="Vet AI" subtitle={`${farmer.district} · ${farmer.subDistrict}`} onLogout={onLogout} />
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="card p-5 mb-6 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div style={{ background: "var(--accent-soft)" }} className="w-11 h-11 rounded-full flex items-center justify-center">
              <User size={20} color="var(--primary)" />
            </div>
            <div>
              <p className="font-semibold text-sm" style={{ color: "var(--ink)" }}>{farmer.name}</p>
              <p className="text-xs" style={{ color: "var(--ink-soft)" }}>Aadhaar •••• •••• {farmer.aadhaar.slice(-4)} · {farmer.mobile}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-ghost" onClick={() => setCallOpen(true)}><Video size={15} /> Talk to vet</button>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}><AlertTriangle size={15} /> Report</button>
          </div>
        </div>

        <AiAdvisoryCard hotspot={pickHotspotFor(farmer.subDistrict)} />
        <AiRiskMap />

        <h3 className="disp text-lg mb-3" style={{ color: "var(--ink)" }}>My animals</h3>
        <div className="grid gap-2 mb-6">
          {animals.length === 0 && <p className="text-sm" style={{ color: "var(--ink-soft)" }}>No animals added yet.</p>}
          {animals.map((a) => (
            <div key={a.id} className="card p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <PawPrint size={16} color="var(--primary)" />
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>{a.name} · {a.species}{a.breed ? ` (${a.breed})` : ""}</p>
                  <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{a.age || "—"} yrs · {a.gender || "—"}</p>
                </div>
              </div>
              <span className="badge" style={{
                background: a.vaccine === "Overdue" ? "var(--danger-soft)" : a.vaccine === "Due soon" ? "var(--amber-soft)" : "#DCEEE3",
                color: a.vaccine === "Overdue" ? "var(--danger)" : a.vaccine === "Due soon" ? "var(--amber)" : "var(--primary)",
              }}>{a.vaccine || "Not set"}</span>
            </div>
          ))}
        </div>

        <h3 className="disp text-lg mb-3" style={{ color: "var(--ink)" }}>My reports</h3>
        <div className="grid gap-2">
          {myReports.length === 0 && <p className="text-sm" style={{ color: "var(--ink-soft)" }}>No reports submitted yet.</p>}
          {myReports.map((r) => (
            <div key={r.id} className="card p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>{r.animalName} {r.breed ? `(${r.breed})` : ""}</p>
                  <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{r.symptom}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
              {r.prescription && (
                <div className="flex items-start gap-2 mt-3 p-3" style={{ background: "var(--bg)", borderRadius: 10 }}>
                  <Pill size={14} color="var(--primary)" style={{ marginTop: 2 }} />
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--ink)" }}>{r.prescription.medicine} · {r.prescription.dosage} · {r.prescription.duration}</p>
                    <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{r.prescription.instructions}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {showModal && <ReportModal animals={animals} onClose={() => setShowModal(false)} onSubmit={submitReport} />}
      {callOpen && <TeleconsultModal personName="Dr. Meera Singh" personRole="Veterinarian · on duty" onClose={() => setCallOpen(false)} />}
    </div>
  );
}
