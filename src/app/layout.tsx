// ============================================================
// layout.tsx — Layout racine avec ThemeProvider
// ============================================================

import type { Metadata } from "next";
import { IBM_Plex_Mono, DM_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SANTÉGAB — Roadmap 3 Semaines",
  description: "Plan d'implémentation du SIH SANTÉGAB",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning évite l'erreur React quand on ajoute
    // la classe "dark" ou "light" côté client (ThemeProvider)
    <html lang="fr" suppressHydrationWarning>
      <body className={`${ibmPlexMono.variable} ${dmSans.variable} font-mono antialiased`}>
        {/*
          ThemeProvider doit envelopper toute l'app.
          defaultTheme="dark" → l'app démarre en mode sombre
          Le thème choisi par l'utilisateur est ensuite persisté
          dans localStorage sous la clé "santegab-theme"
        */}
        <ThemeProvider defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
