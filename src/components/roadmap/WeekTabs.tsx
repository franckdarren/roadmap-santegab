// ============================================================
// WeekTabs — Navigation entre les 3 semaines (thémée)
// ============================================================

"use client";

import { Week } from "@/data/roadmap";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";

interface WeekTabsProps {
  weeks: Week[];
  activeWeekId: number;
  onSelect: (id: number) => void;
}

export function WeekTabs({ weeks, activeWeekId, onSelect }: WeekTabsProps) {
  const { isDark } = useTheme();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
      {weeks.map((week) => {
        const isActive = week.id === activeWeekId;

        return (
          <button
            key={week.id}
            onClick={() => onSelect(week.id)}
            className={cn(
              "relative rounded-xl border p-4 text-left transition-all duration-200",
              "focus:outline-none focus-visible:ring-2"
            )}
            style={{
              backgroundColor: isActive
                ? isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)"
                : "var(--bg-overlay)",
              borderColor: isActive ? "var(--border-default)" : "var(--border-subtle)",
              borderTop: `2px solid ${isActive ? week.color : "transparent"}`,
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-default)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-subtle)";
              }
            }}
          >
            {/* Glow sous la bordure active */}
            {isActive && (
              <span
                className="absolute top-0 left-4 right-4 h-[2px] rounded-full blur-sm -translate-y-[1px]"
                style={{ background: week.color }}
              />
            )}

            {/* Numéro semaine */}
            <p
              className="text-[11px] font-mono font-bold tracking-widest mb-1 uppercase transition-colors duration-200"
              style={{ color: isActive ? week.color : "var(--text-muted)" }}
            >
              {week.label}
            </p>

            {/* Titre */}
            <p
              className="text-[15px] font-semibold leading-tight mb-1 transition-colors duration-200"
              style={{ color: isActive ? "var(--text-primary)" : "var(--text-secondary)" }}
            >
              {week.theme}
            </p>

            {/* Sous-titre */}
            <p
              className="text-[11px] leading-tight line-clamp-2 transition-colors duration-200"
              style={{ color: "var(--text-muted)" }}
            >
              {week.subtitle}
            </p>
          </button>
        );
      })}
    </div>
  );
}
