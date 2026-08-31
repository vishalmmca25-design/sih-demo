import React from "react";
import { ShieldCheck, Sprout, ChevronRight } from "lucide-react";
import { ROLES } from "../data/constants.js";

export default function LoginScreen({ onSelect, onQuickDemo }) {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }} className="flex flex-col items-center justify-center px-6 py-16">
      <div style={{ background: "var(--primary)" }} className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5">
        <ShieldCheck size={26} color="#fff" />
      </div>
      <h1 className="disp text-3xl mb-2" style={{ color: "var(--ink)" }}>Vet AI</h1>
      <p className="text-sm mb-6" style={{ color: "var(--ink-soft)" }}>Livestock health surveillance — choose how you're signing in</p>

      <button onClick={onQuickDemo} className="btn btn-accent mb-8">
        <Sprout size={15} /> Skip to demo — Ram Kumar's farm
      </button>

      <div className="grid gap-4 w-full max-w-md">
        {ROLES.map((r) => {
          const Icon = r.icon;
          return (
            <button key={r.id} onClick={() => onSelect(r.id)} className="card flex items-center gap-4 p-4 text-left" style={{ cursor: "pointer" }}>
              <div style={{ background: "var(--accent-soft)" }} className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={20} color="var(--primary)" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm" style={{ color: "var(--ink)" }}>{r.label}</p>
                <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{r.desc}</p>
              </div>
              <ChevronRight size={18} color="var(--ink-soft)" />
            </button>
          );
        })}
      </div>
      <p className="text-xs mt-10" style={{ color: "var(--ink-soft)" }}>Frontend prototype — no data leaves this session</p>
    </div>
  );
}
