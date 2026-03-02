// ============================================================
// ThemeToggle — Bouton bascule dark/light mode
//
// Design : pill animée avec icône soleil/lune
// Accessible : aria-label, role="switch"
// ============================================================

"use client";

import { useTheme } from "@/components/providers/ThemeProvider";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { isDark, toggleTheme, theme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      role="switch"
      aria-checked={!isDark}
      aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}
      className={cn(
        // Pill container
        "relative inline-flex items-center gap-2 rounded-full px-3 py-1.5",
        "border transition-all duration-300 ease-in-out",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "select-none cursor-pointer",
        // Dark mode styles
        isDark
          ? "bg-white/[0.04] border-white/10 hover:bg-white/[0.08] hover:border-white/20 focus-visible:ring-white/30 focus-visible:ring-offset-[#060A10]"
          : "bg-black/[0.04] border-black/10 hover:bg-black/[0.08] hover:border-black/20 focus-visible:ring-black/30 focus-visible:ring-offset-white",
        className
      )}
    >
      {/* Icône soleil (light mode) */}
      <span
        className={cn(
          "transition-all duration-300",
          isDark ? "opacity-30 scale-75" : "opacity-100 scale-100"
        )}
      >
        <Sun
          size={14}
          className={isDark ? "text-white/50" : "text-amber-500"}
          strokeWidth={2.5}
        />
      </span>

      {/* Label */}
      <span
        className={cn(
          "text-[11px] font-mono font-semibold tracking-wide transition-colors duration-300 min-w-[28px] text-center",
          isDark ? "text-white/40" : "text-black/50"
        )}
      >
        {isDark ? "Dark" : "Light"}
      </span>

      {/* Icône lune (dark mode) */}
      <span
        className={cn(
          "transition-all duration-300",
          isDark ? "opacity-100 scale-100" : "opacity-30 scale-75"
        )}
      >
        <Moon
          size={14}
          className={isDark ? "text-blue-400" : "text-black/40"}
          strokeWidth={2.5}
        />
      </span>
    </button>
  );
}
