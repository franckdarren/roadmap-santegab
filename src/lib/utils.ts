// ============================================================
// lib/utils.ts — Utilitaires partagés
// ============================================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn() — Combine des classes Tailwind de manière sécurisée.
 * Résout les conflits de classes (ex: "p-2 p-4" → "p-4").
 *
 * Utilisé partout dans les composants UI Shadcn.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
