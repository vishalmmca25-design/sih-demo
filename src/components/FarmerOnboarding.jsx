import React, { useState } from "react";
import { ArrowLeft, ChevronRight, Plus, Trash2, CheckCircle2, PawPrint } from "lucide-react";
import { DISTRICTS, SPECIES, SPECIES_BREEDS, VACCINE_STATUS, SAMPLE_FARMER, SAMPLE_ANIMALS } from "../data/constants.js";

export default function FarmerOnboarding({ onComplete, onBack }) {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({ aadhaar: "", name: "", gender: "", mobile: "", address: "", district: "", subDistrict: "" });
  const [errors, setErrors] = useState({});
  const [animals, setAnimals] = useState([]);
  const [animalDraft, setAnimalDraft] = useState({ name: "", species: "", breed: "", age: "", gender: "", vaccine: "" });

  const setField = (key, val) => setProfile((p) => ({ ...p, [key]: val, ...(key === "district" ? { subDistrict: "" } : {}) }));

  const validateProfile = () => {
    const e = {};
    if (!/^\d{12}$/.test(profile.aadhaar)) e.aadhaar = "Enter a valid 12-digit Aadhaar number";
    if (!profile.name.trim()) e.name = "Name is required";
    if (!profile.gender) e.gender = "Select a gender";
    if (!/^\d{10}$/.test(profile.mobile)) e.mobile = "Enter a valid 10-digit mobile number";
    if (!profile.address.trim()) e.address = "Address is required";
    if (!profile.district) e.district = "Select a district";
    if (!profile.subDistrict) e.subDistrict = "Select a sub-district / block";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const addAnimal = () => {
    if (!animalDraft.name.trim() || !animalDraft.species) return;
    setAnimals((a) => [...a, { ...animalDraft, id: Date.now() }]);
    setAnimalDraft({ name: "", species: "", breed: "", age: "", gender: "", vaccine: "" });
  };
  const removeAnimal = (id) => setAnimals((a) => a.filter((x) => x.id !== id));

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }} className="px-6 py-10 flex justify-center">
      <div className="w-full max-w-lg">
        <button onClick={onBack} className="flex items-center gap-1 text-sm mb-5" style={{ color: "var(--ink-soft)" }}>
          <ArrowLeft size={15} /> Back
        </button>
        <div className="flex items-center gap-2 mb-6">
          <div className="badge" style={{ background: step >= 1 ? "var(--accent)" : "var(--border)", color: step >= 1 ? "#fff" : "var(--ink-soft)" }}>1. Your details</div>
          <div style={{ width: 24, height: 1, background: "var(--border)" }} />
          <div className="badge" style={{ background: step >= 2 ? "var(--accent)" : "var(--border)", color: step >= 2 ? "#fff" : "var(--ink-soft)" }}>2. Your animals</div>
        </div>

        {step === 1 && (
          <div className="card p-6">
            <div className="flex items-center justify-between mb-1">
              <h2 className="disp text-xl" style={{ color: "var(--ink)" }}>Tell us about you</h2>
              <button className="btn btn-ghost" style={{ padding: "6px 12px", fontSize: 12 }}
                onClick={() => setProfile(SAMPLE_FARMER)}>Autofill sample</button>
            </div>
            <p className="text-xs mb-5" style={{ color: "var(--ink-soft)" }}>Used to identify your reports and route you to the right vet</p>
            <div className="grid gap-4">
              <div>
                <label className="field-label">Aadhaar number</label>
                <input className="field-input" maxLength={12} placeholder="12-digit number" value={profile.aadhaar}
                  onChange={(e) => setField("aadhaar", e.target.value.replace(/\D/g, ""))} />
                {errors.aadhaar && <p className="field-error">{errors.aadhaar}</p>}
              </div>
              <div>
                <label className="field-label">Full name</label>
                <input className="field-input" placeholder="As per Aadhaar" value={profile.name} onChange={(e) => setField("name", e.target.value)} />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="field-label">Gender</label>
                  <select className="field-input" value={profile.gender} onChange={(e) => setField("gender", e.target.value)}>
                    <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
                  </select>
                  {errors.gender && <p className="field-error">{errors.gender}</p>}
                </div>
                <div>
                  <label className="field-label">Mobile number</label>
                  <input className="field-input" maxLength={10} placeholder="10-digit number" value={profile.mobile}
                    onChange={(e) => setField("mobile", e.target.value.replace(/\D/g, ""))} />
                  {errors.mobile && <p className="field-error">{errors.mobile}</p>}
                </div>
              </div>
              <div>
                <label className="field-label">Address</label>
                <textarea className="field-input" rows={2} placeholder="Village, post office, landmark" value={profile.address}
                  onChange={(e) => setField("address", e.target.value)} />
                {errors.address && <p className="field-error">{errors.address}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="field-label">District</label>
                  <select className="field-input" value={profile.district} onChange={(e) => setField("district", e.target.value)}>
                    <option value="">Select district</option>
                    {Object.keys(DISTRICTS).map((d) => <option key={d}>{d}</option>)}
                  </select>
                  {errors.district && <p className="field-error">{errors.district}</p>}
                </div>
                <div>
                  <label className="field-label">Sub-district / block</label>
                  <select className="field-input" value={profile.subDistrict} disabled={!profile.district} onChange={(e) => setField("subDistrict", e.target.value)}>
                    <option value="">{profile.district ? "Select" : "Choose district first"}</option>
                    {(DISTRICTS[profile.district] || []).map((s) => <option key={s}>{s}</option>)}
                  </select>
                  {errors.subDistrict && <p className="field-error">{errors.subDistrict}</p>}
                </div>
              </div>
            </div>
            <button className="btn btn-primary w-full justify-center mt-6" onClick={() => validateProfile() && setStep(2)}>
              Continue to your animals <ChevronRight size={15} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="card p-6">
            <div className="flex items-center justify-between mb-1">
              <h2 className="disp text-xl" style={{ color: "var(--ink)" }}>Add your animals</h2>
              <button className="btn btn-ghost" style={{ padding: "6px 12px", fontSize: 12 }}
                onClick={() => setAnimals(SAMPLE_ANIMALS)}>Autofill sample</button>
            </div>
            <p className="text-xs mb-5" style={{ color: "var(--ink-soft)" }}>Add each animal you own, including breed — helps the vet and the AI model</p>
            <div className="grid gap-3 p-4 mb-4" style={{ background: "var(--bg)", borderRadius: 12 }}>
              <div className="grid grid-cols-2 gap-3">
                <input className="field-input" placeholder="Animal name" value={animalDraft.name}
                  onChange={(e) => setAnimalDraft((a) => ({ ...a, name: e.target.value }))} />
                <select className="field-input" value={animalDraft.species}
                  onChange={(e) => setAnimalDraft((a) => ({ ...a, species: e.target.value, breed: "" }))}>
                  <option value="">Species</option>
                  {SPECIES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select className="field-input" value={animalDraft.breed} disabled={!animalDraft.species}
                  onChange={(e) => setAnimalDraft((a) => ({ ...a, breed: e.target.value }))}>
                  <option value="">{animalDraft.species ? "Breed" : "Choose species first"}</option>
                  {(SPECIES_BREEDS[animalDraft.species] || []).map((b) => <option key={b}>{b}</option>)}
                </select>
                <input className="field-input" placeholder="Age (years)" value={animalDraft.age}
                  onChange={(e) => setAnimalDraft((a) => ({ ...a, age: e.target.value.replace(/\D/g, "") }))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select className="field-input" value={animalDraft.gender} onChange={(e) => setAnimalDraft((a) => ({ ...a, gender: e.target.value }))}>
                  <option value="">Gender</option><option>Male</option><option>Female</option>
                </select>
                <select className="field-input" value={animalDraft.vaccine} onChange={(e) => setAnimalDraft((a) => ({ ...a, vaccine: e.target.value }))}>
                  <option value="">Vaccine status</option>
                  {VACCINE_STATUS.map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>
              <button className="btn btn-accent justify-center" onClick={addAnimal}><Plus size={15} /> Add this animal</button>
            </div>
            {animals.length > 0 && (
              <div className="grid gap-2 mb-5">
                {animals.map((a) => (
                  <div key={a.id} className="flex items-center justify-between p-3" style={{ border: "1px solid var(--border)", borderRadius: 10 }}>
                    <div className="flex items-center gap-3">
                      <PawPrint size={16} color="var(--primary)" />
                      <div>
                        <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>{a.name} · {a.species}{a.breed ? ` (${a.breed})` : ""}</p>
                        <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{a.age || "—"} yrs · {a.gender || "—"} · {a.vaccine || "Not set"}</p>
                      </div>
                    </div>
                    <button onClick={() => removeAnimal(a.id)}><Trash2 size={16} color="var(--danger)" /></button>
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-3">
              <button className="btn btn-ghost flex-1 justify-center" onClick={() => setStep(1)}>Back</button>
              <button className="btn btn-primary flex-1 justify-center" onClick={() => onComplete(profile, animals)}>
                Finish setup <CheckCircle2 size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
