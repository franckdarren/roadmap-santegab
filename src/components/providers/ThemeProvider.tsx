// ============================================================
// ThemeProvider — Contexte React pour dark/light mode
//
// Stratégie :
// 1. Le thème est stocké dans localStorage pour persistance
// 2. Par défaut : "dark"
// 3. La classe "dark" ou "light" est appliquée sur <html>
// 4. Tous les composants lisent le thème via useTheme()
// ============================================================

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

// ── Types ──────────────────────────────────────────────────
type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

// ── Contexte (null par défaut, erreur si utilisé hors Provider) ──
const ThemeContext = createContext<ThemeContextValue | null>(null);

// ── Provider ───────────────────────────────────────────────
interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: Theme;
}

export function ThemeProvider({
  children,
  defaultTheme = "dark",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  // Lecture du thème sauvegardé dans localStorage au montage
  useEffect(() => {
    const saved = localStorage.getItem("santegab-theme") as Theme | null;
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
    }
    setMounted(true);
  }, []);

  // Application de la classe sur <html> à chaque changement de thème
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;

    // Retire l'ancien thème et applique le nouveau
    root.classList.remove("dark", "light");
    root.classList.add(theme);

    // Persiste dans localStorage
    localStorage.setItem("santegab-theme", theme);
  }, [theme, mounted]);

  // Bascule entre dark et light
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const value: ThemeContextValue = {
    theme,
    toggleTheme,
    isDark: theme === "dark",
  };

  // Évite le flash de contenu non stylé (FOUC) au premier rendu
  // On rend quand même le contenu mais sans transition au démarrage
  if (!mounted) {
    return (
      <ThemeContext.Provider value={value}>
        <div style={{ visibility: "hidden" }}>{children}</div>
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// ── Hook useTheme ───────────────────────────────────────────
/**
 * Hook pour accéder au thème courant et à la fonction de bascule.
 *
 * Usage :
 *   const { theme, toggleTheme, isDark } = useTheme();
 *
 * ⚠️ Doit être utilisé dans un composant enfant de <ThemeProvider>
 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme() doit être utilisé dans un <ThemeProvider>");
  }
  return ctx;
}
