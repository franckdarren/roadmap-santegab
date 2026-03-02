// ============================================================
// RoadmapPage — Composant principal de la roadmap SANTÉGAB
// ============================================================

"use client";

import { useState } from "react";
import { WEEKS } from "@/data/roadmap";
import { Header } from "@/components/roadmap/Header";
import { WeekTabs } from "@/components/roadmap/WeekTabs";
import { WeekPanel } from "@/components/roadmap/WeekPanel";
import { Legend } from "@/components/roadmap/Legend";
import { useTheme } from "@/components/providers/ThemeProvider";

export function RoadmapPage() {
  const [activeWeekId, setActiveWeekId] = useState<number>(1);
  const { isDark } = useTheme();
  const activeWeek = WEEKS.find((w) => w.id === activeWeekId)!;

  return (
    <div
      className="min-h-screen font-mono transition-colors duration-300"
      style={{ backgroundColor: "var(--bg-page)", color: "var(--text-primary)" }}
    >
      {/* Grille subtile en arrière-plan */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          opacity: isDark ? 0.015 : 0.04,
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 39px, var(--grid-color) 39px, var(--grid-color) 40px),
            repeating-linear-gradient(90deg, transparent, transparent 39px, var(--grid-color) 39px, var(--grid-color) 40px)
          `,
        }}
      />

      {/* Glow de la semaine active */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${activeWeek.color}${isDark ? "12" : "08"} 0%, transparent 70%)`,
          transition: "background 0.5s ease",
        }}
      />

      {/* Header sticky */}
      <Header />

      {/* Contenu principal */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 relative z-10">

        {/* Légende */}
        <div className="mb-6">
          <Legend />
        </div>

        {/* Navigation semaines */}
        <WeekTabs
          weeks={WEEKS}
          activeWeekId={activeWeekId}
          onSelect={setActiveWeekId}
        />

        {/* Panneau semaine active */}
        <WeekPanel key={activeWeekId} week={activeWeek} />

        {/* Footer */}
        <footer
          className="mt-12 pt-6 border-t text-center transition-colors duration-300"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <p
            className="text-[11px] font-mono transition-colors duration-300"
            style={{ color: "var(--text-foreground)" }}
          >
            SANTÉGAB · Laravel 11 · Next.js TypeScript · PostgreSQL/Supabase
          </p>
        </footer>
      </main>
    </div>
  );
}
