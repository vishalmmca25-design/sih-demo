import React, { useState } from "react";
import { Camera } from "lucide-react";
import { DISEASE_OPTIONS } from "../data/constants.js";

export default function ReportModal({ animals, onClose, onSubmit }) {
  const [animalId, setAnimalId] = useState(animals[0]?.id || "");
  const [disease, setDisease] = useState(DISEASE_OPTIONS[0]);
  const [symptom, setSymptom] = useState("");
  const [fileName, setFileName] = useState("");

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)" }} className="flex items-center justify-center px-6 z-50">
      <div className="card p-6 w-full max-w-sm">
        <h3 className="disp text-lg mb-4" style={{ color: "var(--ink)" }}>Report a symptom or disease</h3>
        <label className="field-label">Which animal</label>
        <select className="field-input mb-4" value={animalId} onChange={(e) => setAnimalId(e.target.value)}>
          {animals.map((a) => <option key={a.id} value={a.id}>{a.name} · {a.species}</option>)}
        </select>
        <label className="field-label">Suspected disease (if any)</label>
        <select className="field-input mb-4" value={disease} onChange={(e) => setDisease(e.target.value)}>
          {DISEASE_OPTIONS.map((d) => <option key={d}>{d}</option>)}
        </select>
        <label className="field-label">What are you seeing</label>
        <textarea className="field-input mb-4" rows={3} placeholder="e.g. loss of appetite, skin lesions, fever"
          value={symptom} onChange={(e) => setSymptom(e.target.value)} />
        <label className="field-label">Photo (optional)</label>
        <label className="flex items-center gap-2 p-3 mb-5 text-xs justify-center" style={{ border: "1px dashed var(--border)", borderRadius: 10, color: "var(--ink-soft)", cursor: "pointer" }}>
          <Camera size={15} /> {fileName || "Tap to attach a photo"}
          <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files[0]?.name || "")} />
        </label>
        <div className="flex gap-3">
          <button className="btn btn-ghost flex-1 justify-center" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary flex-1 justify-center" disabled={!symptom.trim()}
            onClick={() => { onSubmit(animalId, disease, symptom, fileName); onClose(); }}>
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
