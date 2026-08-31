import React from "react";
import { ShieldCheck, LogOut } from "lucide-react";

export default function TopBar({ title, subtitle, onLogout }) {
  return (
    <div style={{ background: "var(--primary)" }} className="text-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div style={{ background: "var(--accent)" }} className="w-9 h-9 rounded-full flex items-center justify-center">
          <ShieldCheck size={18} color="#fff" />
        </div>
        <div>
          <p className="disp text-lg leading-none">{title}</p>
          {subtitle && <p className="text-xs opacity-80 mt-1">{subtitle}</p>}
        </div>
      </div>
      <button onClick={onLogout} className="btn" style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}>
        <LogOut size={15} /> Switch role
      </button>
    </div>
  );
}
