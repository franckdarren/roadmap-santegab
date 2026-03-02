// ============================================================
// WeekPanel — Panneau complet d'une semaine (thémé)
// ============================================================

import { Week, TASK_TYPE_CONFIG, getWeekStats } from "@/data/roadmap";
import { DayCard } from "./DayCard";

interface WeekPanelProps {
  week: Week;
}

export function WeekPanel({ week }: WeekPanelProps) {
  const stats = getWeekStats(week);

  return (
    <div className="animate-fade-in">
      {/* ── Résumé de la semaine ── */}
      <div
        className="rounded-xl p-4 mb-5 border transition-colors duration-300"
        style={{
          background: `${week.color}08`,
          borderColor: `${week.color}20`,
        }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <StatPill value={stats.total} label="tâches" color={week.color} />
          <StatPill value={`⚡ ${stats.critical}`} label="critiques" color="#EF4444" />
          {Object.entries(stats.byType).map(([type, count]) => {
            const cfg = TASK_TYPE_CONFIG[type as keyof typeof TASK_TYPE_CONFIG];
            if (!cfg) return null;
            return (
              <span
                key={type}
                className="text-[11px] font-mono px-2 py-1 rounded-md border"
                style={{
                  background: `${cfg.color}10`,
                  borderColor: `${cfg.color}30`,
                  color: cfg.color,
                }}
              >
                {count} {cfg.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* ── Jours ── */}
      <div className="flex flex-col gap-3">
        {week.days.map((day, i) => (
          <DayCard key={day.date} day={day} weekColor={week.color} dayIndex={i} />
        ))}
      </div>
    </div>
  );
}

function StatPill({ value, label, color }: { value: string | number; label: string; color: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-sm font-bold font-mono" style={{ color }}>{value}</span>
      <span className="text-[11px]" style={{ color: "var(--text-muted)" }}>{label}</span>
    </div>
  );
}
