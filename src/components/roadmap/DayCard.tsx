// ============================================================
// DayCard — Carte d'un jour avec accordion (thémée)
// ============================================================

"use client";

import { useState } from "react";
import { Day, TASK_TYPE_CONFIG, getTotalTime } from "@/data/roadmap";
import { TaskBadge } from "./TaskBadge";
import { cn } from "@/lib/utils";
import { ChevronDown, Zap, PackageCheck, Clock } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface DayCardProps {
  day: Day;
  weekColor: string;
  dayIndex: number;
}

export function DayCard({ day, weekColor, dayIndex }: DayCardProps) {
  const [open, setOpen] = useState(false);
  const { isDark } = useTheme();

  const critical = day.tasks.filter((t) => t.critical).length;
  const totalTime = getTotalTime(day.tasks);

  const byType = day.tasks.reduce<Record<string, number>>((acc, t) => {
    acc[t.type] = (acc[t.type] || 0) + 1;
    return acc;
  }, {});

  return (
    <div
      className="rounded-xl border transition-all duration-300 animate-fade-in"
      style={{
        animationDelay: `${dayIndex * 80}ms`,
        backgroundColor: "var(--bg-surface)",
        borderColor: open ? "var(--border-default)" : "var(--border-subtle)",
        borderTop: `2px solid ${open ? weekColor : "transparent"}`,
      }}
    >
      {/* ── Header cliquable ── */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 p-4 text-left group"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          {/* Badge jour */}
          <div
            className="flex flex-col items-center justify-center w-11 h-11 rounded-lg shrink-0 font-mono font-bold text-xs leading-tight"
            style={{
              background: `${weekColor}18`,
              border: `1px solid ${weekColor}40`,
              color: weekColor,
            }}
          >
            <span>{day.day}</span>
            <span className="text-[10px] opacity-60">{day.date}</span>
          </div>

          <div>
            <p
              className="text-sm font-semibold transition-colors duration-150"
              style={{ color: "var(--text-primary)" }}
            >
              {day.title}
            </p>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <span
                className="text-[11px] font-mono flex items-center gap-1 transition-colors"
                style={{ color: "var(--text-muted)" }}
              >
                <Clock size={9} />
                {totalTime}
              </span>
              <span style={{ color: "var(--text-muted)" }} className="text-[11px]">·</span>
              <span
                className="text-[11px] font-mono transition-colors"
                style={{ color: "var(--text-muted)" }}
              >
                {day.tasks.length} tâches
              </span>
              {critical > 0 && (
                <>
                  <span style={{ color: "var(--text-muted)" }} className="text-[11px]">·</span>
                  <span className="text-[11px] text-red-400/80 font-mono flex items-center gap-1">
                    <Zap size={9} className="fill-red-400/80" />
                    {critical} critiques
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Pills types + chevron */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:flex gap-1 flex-wrap justify-end">
            {Object.entries(byType).map(([type, count]) => {
              const cfg = TASK_TYPE_CONFIG[type as keyof typeof TASK_TYPE_CONFIG];
              if (!cfg) return null;
              return (
                <span
                  key={type}
                  className="text-[10px] px-1.5 py-0.5 rounded font-mono border"
                  style={{
                    background: `${cfg.color}${isDark ? "12" : "15"}`,
                    borderColor: `${cfg.color}${isDark ? "30" : "35"}`,
                    color: cfg.color,
                  }}
                >
                  {count} {cfg.label.split(" ")[0].toLowerCase()}
                </span>
              );
            })}
          </div>

          <ChevronDown
            size={16}
            className="transition-all duration-300"
            style={{
              color: "var(--text-muted)",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </div>
      </button>

      {/* ── Accordéon ── */}
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? "9999px" : "0", opacity: open ? 1 : 0 }}
      >
        <div
          className="px-4 pb-4 pt-4 border-t"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {/* Tâches */}
          <div className="flex flex-col gap-1.5">
            {day.tasks.map((task) => (
              <TaskBadge key={task.id} task={task} />
            ))}
          </div>

          {/* Livrable du jour */}
          <div
            className="mt-4 rounded-lg p-3 border-l-[3px]"
            style={{
              background: `${weekColor}${isDark ? "08" : "0a"}`,
              borderLeftColor: weekColor,
              border: `1px solid ${weekColor}${isDark ? "20" : "30"}`,
              borderLeft: `3px solid ${weekColor}`,
            }}
          >
            <p
              className="text-[10px] font-bold font-mono tracking-widest mb-1 uppercase"
              style={{ color: weekColor }}
            >
              <PackageCheck size={11} className="inline mr-1" />
              Livrable du jour
            </p>
            <p
              className="text-[13px] transition-colors"
              style={{ color: "var(--text-secondary)" }}
            >
              {day.deliverable}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
