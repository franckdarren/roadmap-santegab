// ============================================================
// Header — En-tête SANTÉGAB avec stats globales + ThemeToggle
// ============================================================

"use client";

import { getGlobalStats } from "@/data/roadmap";
import { Activity, ShieldCheck, TestTube2, Code2, CalendarDays } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useTheme } from "@/components/providers/ThemeProvider";

export function Header() {
  const stats = getGlobalStats();
  const { isDark } = useTheme();

  const STATS = [
    { icon: CalendarDays, label: "Tâches totales", value: stats.total,               color: isDark ? "#F1F5F9" : "#0F172A" },
    { icon: ShieldCheck,  label: "Critiques",      value: `⚡ ${stats.critical}`,   color: "#EF4444" },
    { icon: TestTube2,    label: "Tests",           value: stats.byType["test"] ?? 0, color: "#F87171" },
    { icon: Code2,        label: "Backend",         value: stats.byType["backend"] ?? 0, color: "#60A5FA" },
    { icon: Activity,     label: "Livrables",       value: "15 jours",               color: "#10B981" },
  ];

  return (
    <header
      className="border-b backdrop-blur-xl sticky top-0 z-40 transition-colors duration-300"
      style={{
        backgroundColor: "var(--header-bg)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
        {/* ── Logo + titre + ThemeToggle ── */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="flex items-start gap-3">
            {/* Logo */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
              style={{ background: "linear-gradient(135deg, #10B981 0%, #3B82F6 100%)" }}
            >
              🏥
            </div>
            <div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <h1
                  className="text-xl font-black tracking-tight font-mono transition-colors duration-300"
                  style={{ color: "var(--text-primary)" }}
                >
                  SANTÉGAB
                </h1>
                <span
                  className="text-[10px] font-mono tracking-widest uppercase transition-colors duration-300"
                  style={{ color: "var(--text-muted)" }}
                >
                  SIH Multi-structures · Gabon
                </span>
              </div>
              <p
                className="text-[12px] mt-0.5 transition-colors duration-300"
                style={{ color: "var(--text-muted)" }}
              >
                Roadmap d'implémentation · 3 semaines · 15 jours · 120h estimées
              </p>
            </div>
          </div>

          {/* Bouton toggle dark/light */}
          <div className="shrink-0 mt-1">
            <ThemeToggle />
          </div>
        </div>

        {/* ── Stats globales ── */}
        <div className="flex flex-wrap gap-2">
          {STATS.map(({ icon: Icon, label, value, color }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-lg px-3 py-2 border transition-colors duration-300"
              style={{
                backgroundColor: "var(--bg-overlay)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <Icon size={13} style={{ color }} />
              <div>
                <p className="text-sm font-bold font-mono leading-none" style={{ color }}>
                  {value}
                </p>
                <p
                  className="text-[10px] mt-0.5 font-mono transition-colors duration-300"
                  style={{ color: "var(--text-muted)" }}
                >
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
