import React, { useState } from "react";
import { Pill, Send } from "lucide-react";

export default function PrescriptionModal({ caseData, onClose, onSave }) {
  const [medicine, setMedicine] = useState("");
  const [dosage, setDosage] = useState("");
  const [duration, setDuration] = useState("");
  const [instructions, setInstructions] = useState("");
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)" }} className="flex items-center justify-center px-6 z-50">
      <div className="card p-6 w-full max-w-sm">
        <div className="flex items-center gap-2 mb-1">
          <Pill size={16} color="var(--primary)" />
          <h3 className="disp text-lg" style={{ color: "var(--ink)" }}>Prescribe treatment</h3>
        </div>
        <p className="text-xs mb-4" style={{ color: "var(--ink-soft)" }}>{caseData.animalName} · {caseData.symptom}</p>
        <label className="field-label">Medicine</label>
        <input className="field-input mb-3" placeholder="e.g. Oxytetracycline" value={medicine} onChange={(e) => setMedicine(e.target.value)} />
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="field-label">Dosage</label>
            <input className="field-input" placeholder="e.g. 10mg/kg" value={dosage} onChange={(e) => setDosage(e.target.value)} />
          </div>
          <div>
            <label className="field-label">Duration</label>
            <input className="field-input" placeholder="e.g. 5 days" value={duration} onChange={(e) => setDuration(e.target.value)} />
          </div>
        </div>
        <label className="field-label">Instructions for farmer</label>
        <textarea className="field-input mb-5" rows={2} placeholder="e.g. isolate animal, give with feed"
          value={instructions} onChange={(e) => setInstructions(e.target.value)} />
        <div className="flex gap-3">
          <button className="btn btn-ghost flex-1 justify-center" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary flex-1 justify-center" disabled={!medicine.trim()}
            onClick={() => { onSave({ medicine, dosage, duration, instructions }); onClose(); }}>
            <Send size={14} /> Send
          </button>
        </div>
      </div>
    </div>
  );
}
