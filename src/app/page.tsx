// ============================================================
// app/page.tsx — Page principale (Server Component)
// ============================================================

import { RoadmapPage } from "@/components/roadmap/RoadmapPage";

export const metadata = {
  title: "SANTÉGAB — Roadmap Implémentation 3 Semaines",
  description:
    "Plan d'implémentation détaillé du Système d'Information Hospitalier SANTÉGAB — 15 jours, 120h, Laravel 11 + Next.js TypeScript",
};

export default function Home() {
  return <RoadmapPage />;
}
