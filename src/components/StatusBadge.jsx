import React from "react";
import { Clock, Stethoscope, CheckCircle2 } from "lucide-react";

export default function StatusBadge({ status }) {
  const map = {
    "Pending AI triage": { bg: "var(--amber-soft)", color: "var(--amber)", icon: Clock },
    "Vet assigned": { bg: "var(--accent-soft)", color: "var(--accent)", icon: Stethoscope },
    "Treated": { bg: "#DCEEE3", color: "var(--primary)", icon: CheckCircle2 },
  };
  const s = map[status] || map["Pending AI triage"];
  const Icon = s.icon;
  return <span className="badge" style={{ background: s.bg, color: s.color }}><Icon size={12} /> {status}</span>;
}
