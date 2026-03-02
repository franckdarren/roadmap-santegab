// ============================================================
// Legend — Légende des types de tâches (thémée)
// ============================================================

import { TASK_TYPE_CONFIG } from "@/data/roadmap";
import { Zap } from "lucide-react";

export function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
      <span
        className="mr-1 tracking-widest uppercase text-[10px]"
        style={{ color: "var(--text-faint)" }}
      >
        Légende
      </span>

      {Object.entries(TASK_TYPE_CONFIG).map(([key, cfg]) => (
        <span
          key={key}
          className="flex items-center gap-1 px-2 py-1 rounded-md border transition-colors duration-300"
          style={{
            background: `${cfg.color}10`,
            borderColor: `${cfg.color}25`,
            color: cfg.color,
          }}
        >
          {cfg.label}
        </span>
      ))}

      {/* Badge critique */}
      <span
        className="flex items-center gap-1 px-2 py-1 rounded-md border"
        style={{
          background: "rgba(239,68,68,0.10)",
          borderColor: "rgba(239,68,68,0.30)",
          color: "#F87171",
        }}
      >
        <Zap size={10} className="fill-red-400" />
        Critique (bloquant)
      </span>
    </div>
  );
}
