// ============================================================
// SANTÉGAB — Données complètes de la roadmap 3 semaines
// ============================================================

export type TaskType =
  | "backend"
  | "frontend"
  | "database"
  | "test"
  | "devops"
  | "security"
  | "docs";

export interface Task {
  id: string;
  label: string;
  time: string;
  type: TaskType;
  critical: boolean;
}

export interface Day {
  day: string;      // Lun, Mar, ...
  date: string;     // J1, J2, ...
  title: string;
  duration: string;
  tasks: Task[];
  deliverable: string;
}

export interface Week {
  id: number;
  label: string;
  theme: string;
  subtitle: string;
  color: string;
  days: Day[];
}

export const TASK_TYPE_CONFIG: Record<TaskType, { label: string; color: string; bg: string }> = {
  backend: {
    label: "Backend",
    color: "#60A5FA",
    bg: "bg-[#0A101F] border-blue-500/30 text-blue-100 shadow-[inset_0_1px_1px_rgba(59,130,246,0.1)]"
  },
  frontend: {
    label: "Frontend",
    color: "#34D399",
    bg: "bg-[#061210] border-emerald-500/30 text-emerald-100 shadow-[inset_0_1px_1px_rgba(16,185,129,0.1)]"
  },
  database: {
    label: "Base de données",
    color: "#A78BFA",
    bg: "bg-[#0F0A1F] border-violet-500/30 text-violet-100 shadow-[inset_0_1px_1px_rgba(139,92,246,0.1)]"
  },
  test: {
    label: "Tests",
    color: "#F87171",
    bg: "bg-[#1A0B0B] border-red-500/30 text-red-100 shadow-[inset_0_1px_1px_rgba(239,68,68,0.1)]"
  },
  devops: {
    label: "DevOps",
    color: "#FBBF24",
    bg: "bg-[#1A1404] border-amber-500/30 text-amber-100 shadow-[inset_0_1px_1px_rgba(245,158,11,0.1)]"
  },
  security: {
    label: "Sécurité",
    color: "#F472B6",
    bg: "bg-[#1A0B14] border-pink-500/30 text-pink-100 shadow-[inset_0_1px_1px_rgba(236,72,153,0.1)]"
  },
  docs: {
    label: "Docs",
    color: "#94A3B8",
    bg: "bg-[#0F172A] border-slate-700/50 text-slate-200 shadow-[inset_0_1px_1px_rgba(148,163,184,0.1)]"
  },
};

export const WEEKS: Week[] = [
  {
    id: 1,
    label: "Semaine 1",
    theme: "Fondations & Sécurité",
    subtitle: "Setup, BDD complète, multi-tenant, auth, tests isolation",
    color: "#10B981",
    days: [
      {
        day: "Lun", date: "J1", title: "Setup Infrastructure", duration: "8h",
        deliverable: "Projet initialisé et déployable sur staging",
        tasks: [
          { id: "S1-01", label: "Init Laravel 11 + configuration PostgreSQL/Supabase", time: "2h", type: "backend", critical: true },
          { id: "S1-02", label: "Init Next.js TypeScript + Shadcn/UI + Tailwind CSS", time: "1h30", type: "frontend", critical: false },
          { id: "S1-03", label: "Structure Clean Architecture (Domain/Application/Infrastructure)", time: "1h", type: "backend", critical: true },
          { id: "S1-04", label: "Config GitLab + branches (main / dev / staging)", time: "45min", type: "devops", critical: false },
          { id: "S1-05", label: "Config environnements .env dev / staging / prod", time: "30min", type: "devops", critical: false },
          { id: "S1-06", label: "Installation packages : Sanctum, Spatie Permission, Pest", time: "30min", type: "backend", critical: false },
          { id: "S1-07", label: "Config S3-compatible (Supabase Storage) pour fichiers médicaux", time: "1h", type: "backend", critical: false },
        ],
      },
      {
        day: "Mar", date: "J2", title: "Migrations Base de Données", duration: "8h",
        deliverable: "Schéma BDD complet avec tous les index et contraintes",
        tasks: [
          { id: "S1-08", label: "Migration : hospitals + index optimisés", time: "30min", type: "database", critical: true },
          { id: "S1-09", label: "Migration : users + login_attempts (anti-brute force)", time: "30min", type: "database", critical: true },
          { id: "S1-10", label: "Migration : hospital_user pivot (rôles par établissement)", time: "30min", type: "database", critical: true },
          { id: "S1-11", label: "Migration : patients + santegab_code (SGB-YYYY-NNNNN)", time: "45min", type: "database", critical: true },
          { id: "S1-12", label: "Migration : health_records, allergies, chronic_conditions", time: "1h", type: "database", critical: true },
          { id: "S1-13", label: "Migration : consultations, prescriptions, exam_requests", time: "1h", type: "database", critical: true },
          { id: "S1-14", label: "Migration : lab_results, imaging_results, medical_documents", time: "1h", type: "database", critical: false },
          { id: "S1-15", label: "Migration : invoices, invoice_items, payments", time: "45min", type: "database", critical: false },
          { id: "S1-16", label: "Migration : stock_items, stock_movements", time: "30min", type: "database", critical: false },
          { id: "S1-17", label: "Migration : insurance_providers, patient_insurances", time: "30min", type: "database", critical: false },
          { id: "S1-18", label: "Migration : audit_logs + index (traçabilité légale)", time: "30min", type: "database", critical: true },
          { id: "S1-19", label: "Migration : sync_queue (gestion mode offline)", time: "20min", type: "database", critical: false },
        ],
      },
      {
        day: "Mer", date: "J3", title: "Multi-tenant & Authentification", duration: "8h",
        deliverable: "Auth fonctionnelle + isolation multi-tenant garantie et testée",
        tasks: [
          { id: "S1-20", label: "HospitalScope — Global Scope Eloquent (filtre auto hospital_id)", time: "1h", type: "backend", critical: true },
          { id: "S1-21", label: "Trait HasHospitalScope → appliqué sur tous les modèles métier", time: "1h", type: "backend", critical: true },
          { id: "S1-22", label: "Middleware EnsureHospitalContext (bloque si contexte manquant)", time: "1h30", type: "backend", critical: true },
          { id: "S1-23", label: "API Auth : login / logout / refresh token (Sanctum)", time: "2h", type: "backend", critical: true },
          { id: "S1-24", label: "Enum UserRole (super_admin, admin, médecin, infirmier...)", time: "30min", type: "backend", critical: false },
          { id: "S1-25", label: "Rate limiting login — protection brute force (5 tentatives)", time: "45min", type: "security", critical: true },
          { id: "S1-26", label: "AuditService + AuditAction enum (traçabilité obligatoire)", time: "1h", type: "backend", critical: true },
        ],
      },
      {
        day: "Jeu", date: "J4", title: "Tests Critiques + Seeders", duration: "8h",
        deliverable: "Tests verts, CI/CD configuré, données de test disponibles",
        tasks: [
          { id: "S1-27", label: "Test isolation : user hôpital A ne voit JAMAIS les données hôpital B", time: "1h30", type: "test", critical: true },
          { id: "S1-28", label: "Test auth : login valide / invalide / compte verrouillé", time: "1h", type: "test", critical: true },
          { id: "S1-29", label: "Test middleware : requête sans hospital_id → 403 obligatoire", time: "45min", type: "test", critical: true },
          { id: "S1-30", label: "Seeder SuperAdmin global SANTÉGAB", time: "30min", type: "backend", critical: false },
          { id: "S1-31", label: "Seeder 12 assurances (CNAMGS, ASCOMA, AXA, OGAR...)", time: "30min", type: "backend", critical: false },
          { id: "S1-32", label: "Seeder établissement de test + users par rôle", time: "45min", type: "backend", critical: false },
          { id: "S1-33", label: "Pipeline CI/CD GitLab : lint → tests → deploy staging auto", time: "1h30", type: "devops", critical: false },
          { id: "S1-34", label: "Documentation Postman : Auth + Hospitals collection", time: "1h", type: "docs", critical: false },
        ],
      },
      {
        day: "Ven", date: "J5", title: "Frontend Auth + Layout", duration: "8h",
        deliverable: "Login fonctionnel + dashboard accessible avec navigation",
        tasks: [
          { id: "S1-35", label: "Page Login (form Shadcn, validation Zod, gestion erreurs)", time: "2h", type: "frontend", critical: true },
          { id: "S1-36", label: "authService.ts (login / logout / refresh + interceptor Axios)", time: "1h", type: "frontend", critical: true },
          { id: "S1-37", label: "useAuth hook + authStore Zustand (état global auth)", time: "1h30", type: "frontend", critical: true },
          { id: "S1-38", label: "Layout Dashboard (sidebar responsive + header + breadcrumb)", time: "2h", type: "frontend", critical: false },
          { id: "S1-39", label: "Route guard Next.js (redirect si non authentifié)", time: "45min", type: "frontend", critical: true },
          { id: "S1-40", label: "Sélecteur établissement (user multi-hôpital)", time: "45min", type: "frontend", critical: false },
        ],
      },
    ],
  },

  {
    id: 2,
    label: "Semaine 2",
    theme: "Modules Médicaux Core",
    subtitle: "Patient global, Carnet santé, Consultation, Labo, Imagerie",
    color: "#3B82F6",
    days: [
      {
        day: "Lun", date: "J6", title: "Module Patient", duration: "8h",
        deliverable: "API Patient complète, testée et documentée",
        tasks: [
          { id: "S2-01", label: "Model Patient + relations (hospitals, healthRecord, insurances)", time: "45min", type: "backend", critical: true },
          { id: "S2-02", label: "CreatePatientDTO + UpdatePatientDTO (découplage HTTP/métier)", time: "30min", type: "backend", critical: false },
          { id: "S2-03", label: "CreatePatientRequest — validation stricte (national_id unique)", time: "30min", type: "backend", critical: false },
          { id: "S2-04", label: "PatientRepository (create, findByCode, searchAdvanced)", time: "1h", type: "backend", critical: false },
          { id: "S2-05", label: "PatientService — génération code SGB-YYYY-NNNNN séquentiel", time: "1h30", type: "backend", critical: true },
          { id: "S2-06", label: "PatientController — CRUD + recherche multi-critères", time: "1h", type: "backend", critical: false },
          { id: "S2-07", label: "PatientPolicy — droits création/lecture/modification par rôle", time: "45min", type: "backend", critical: true },
          { id: "S2-08", label: "Tests unitaires PatientService (création + code unique)", time: "1h", type: "test", critical: true },
          { id: "S2-09", label: "Tests feature API patient (CRUD + isolation hospital_id)", time: "1h", type: "test", critical: true },
        ],
      },
      {
        day: "Mar", date: "J7", title: "Carnet de Santé Numérique", duration: "8h",
        deliverable: "Carnet de santé avec QR code sécurisé et audit trail complet",
        tasks: [
          { id: "S2-10", label: "Models : HealthRecord, Allergy, ChronicCondition", time: "45min", type: "backend", critical: true },
          { id: "S2-11", label: "HealthRecordService — CRUD + audit à chaque lecture/écriture", time: "2h", type: "backend", critical: true },
          { id: "S2-12", label: "GenerateQrCodeAction — token SHA256 + expiration 24h", time: "1h", type: "backend", critical: true },
          { id: "S2-13", label: "QrCodeAccessService — validation token + log accès obligatoire", time: "1h", type: "backend", critical: true },
          { id: "S2-14", label: "Upload sécurisé documents médicaux (S3 + URLs signées temporaires)", time: "1h30", type: "backend", critical: true },
          { id: "S2-15", label: "HealthRecordPolicy — accès cross-tenant selon rôle et autorisation", time: "45min", type: "backend", critical: true },
          { id: "S2-16", label: "Tests : QR expiré → 403 | QR valide → 200 | accès loggé", time: "1h", type: "test", critical: true },
        ],
      },
      {
        day: "Mer", date: "J8", title: "Module Consultation", duration: "8h",
        deliverable: "Consultation + prescription + demandes d'examens opérationnels",
        tasks: [
          { id: "S2-17", label: "Models : Consultation, Prescription, ExamRequest", time: "45min", type: "backend", critical: true },
          { id: "S2-18", label: "ConsultationService (create / update / close / cancel)", time: "1h30", type: "backend", critical: false },
          { id: "S2-19", label: "PrescriptionService — création ordonnance structurée", time: "1h", type: "backend", critical: false },
          { id: "S2-20", label: "ExamRequestService — demandes labo + imagerie avec priorité", time: "1h", type: "backend", critical: false },
          { id: "S2-21", label: "Génération PDF compte rendu consultation (DomPDF)", time: "1h30", type: "backend", critical: false },
          { id: "S2-22", label: "Intégration automatique prescription → carnet patient", time: "45min", type: "backend", critical: true },
          { id: "S2-23", label: "Tests ConsultationService + isolation hospital_id stricte", time: "1h", type: "test", critical: true },
        ],
      },
      {
        day: "Jeu", date: "J9", title: "Laboratoire & Imagerie", duration: "8h",
        deliverable: "Labo + Imagerie avec workflow validation et intégration carnet",
        tasks: [
          { id: "S2-24", label: "Models : LabResult, ImagingResult", time: "30min", type: "backend", critical: false },
          { id: "S2-25", label: "LabResultService — saisie + upload PDF + workflow validation", time: "1h30", type: "backend", critical: false },
          { id: "S2-26", label: "ImagingService — compte rendu radiologue + upload images", time: "1h30", type: "backend", critical: false },
          { id: "S2-27", label: "Workflow validation : laborantin → responsable → validé", time: "1h", type: "backend", critical: false },
          { id: "S2-28", label: "Intégration automatique résultats → carnet patient", time: "1h", type: "backend", critical: true },
          { id: "S2-29", label: "LabPolicy + ImagingPolicy — accès régulé par rôle", time: "45min", type: "backend", critical: true },
          { id: "S2-30", label: "Tests workflow validation labo (états : pending → validé)", time: "45min", type: "test", critical: false },
        ],
      },
      {
        day: "Ven", date: "J10", title: "Frontend Patients + Carnet", duration: "8h",
        deliverable: "Interfaces patient et carnet de santé complètes et responsives",
        tasks: [
          { id: "S2-31", label: "patientService.ts + types TypeScript stricts (Patient, HealthRecord)", time: "1h", type: "frontend", critical: false },
          { id: "S2-32", label: "Page liste patients — search, pagination, filtres avancés", time: "2h", type: "frontend", critical: false },
          { id: "S2-33", label: "Page fiche patient — infos, assurances, résumé médical", time: "1h30", type: "frontend", critical: false },
          { id: "S2-34", label: "Page carnet de santé — antécédents, allergies, documents", time: "2h", type: "frontend", critical: false },
          { id: "S2-35", label: "Page accès QR code — validation token + affichage carnet", time: "1h30", type: "frontend", critical: true },
        ],
      },
    ],
  },

  {
    id: 3,
    label: "Semaine 3",
    theme: "Finance, Admin & Offline",
    subtitle: "Pharmacie, Facturation, Assurances, Statistiques, Sync offline",
    color: "#F59E0B",
    days: [
      {
        day: "Lun", date: "J11", title: "Pharmacie & Stocks", duration: "8h",
        deliverable: "Module pharmacie + stocks avec alertes automatiques actives",
        tasks: [
          { id: "S3-01", label: "Models : StockItem, StockMovement, Dispensation", time: "45min", type: "backend", critical: false },
          { id: "S3-02", label: "StockService — entrées/sorties/calcul seuil critique", time: "2h", type: "backend", critical: false },
          { id: "S3-03", label: "PharmacyService — délivrance + liaison prescription médicale", time: "1h30", type: "backend", critical: false },
          { id: "S3-04", label: "Event StockAlert — alerte automatique quand stock < seuil", time: "1h", type: "backend", critical: false },
          { id: "S3-05", label: "Page pharmacie + stocks (Frontend Shadcn)", time: "2h", type: "frontend", critical: false },
          { id: "S3-06", label: "Tests StockService — mouvement de stock + seuil alerte", time: "45min", type: "test", critical: false },
        ],
      },
      {
        day: "Mar", date: "J12", title: "Facturation & Assurances", duration: "8h",
        deliverable: "Facturation complète avec calcul automatique part assurance/patient",
        tasks: [
          { id: "S3-07", label: "Models : Invoice, InvoiceItem, Payment, PatientInsurance", time: "45min", type: "backend", critical: false },
          { id: "S3-08", label: "CalculateInsuranceShareAction — calcul dynamique (taux CNAMGS 80% etc.)", time: "1h", type: "backend", critical: true },
          { id: "S3-09", label: "BillingService — création facture + calcul automatique assurance", time: "1h30", type: "backend", critical: true },
          { id: "S3-10", label: "PaymentService — enregistrement paiements multi-méthodes", time: "1h", type: "backend", critical: false },
          { id: "S3-11", label: "Génération PDF factures (DomPDF — logo hôpital + détail)", time: "1h30", type: "backend", critical: false },
          { id: "S3-12", label: "BillingPolicy — accès régulé comptable / admin / médecin", time: "30min", type: "backend", critical: true },
          { id: "S3-13", label: "Tests CalculateInsuranceShareAction — tous les cas limites", time: "45min", type: "test", critical: true },
        ],
      },
      {
        day: "Mer", date: "J13", title: "Comptabilité + Statistiques", duration: "8h",
        deliverable: "Comptabilité + statistiques + exports PDF/Excel opérationnels",
        tasks: [
          { id: "S3-14", label: "AccountingService — journal comptable + recettes/dépenses", time: "1h30", type: "backend", critical: false },
          { id: "S3-15", label: "Event AccountingEntry — création auto à chaque paiement", time: "1h", type: "backend", critical: false },
          { id: "S3-16", label: "Export Excel comptabilité (Maatwebsite Excel)", time: "1h", type: "backend", critical: false },
          { id: "S3-17", label: "StatisticsService — activité médicale + KPIs financiers", time: "1h30", type: "backend", critical: false },
          { id: "S3-18", label: "Export PDF/Excel rapports statistiques mensuels", time: "1h", type: "backend", critical: false },
          { id: "S3-19", label: "Page Facturation + Assurances (Frontend)", time: "1h30", type: "frontend", critical: false },
          { id: "S3-20", label: "Page Comptabilité (Frontend)", time: "30min", type: "frontend", critical: false },
        ],
      },
      {
        day: "Jeu", date: "J14", title: "Mode Offline / Synchronisation", duration: "8h",
        deliverable: "Mode offline fonctionnel — sync automatique à la reconnexion",
        tasks: [
          { id: "S3-21", label: "Config LocalForage (IndexedDB) + schéma local par module", time: "1h", type: "frontend", critical: true },
          { id: "S3-22", label: "SyncManager.ts — file d'attente offline FIFO avec retry", time: "2h", type: "frontend", critical: true },
          { id: "S3-23", label: "useOfflineSync hook + indicateur connexion UI (badge online/offline)", time: "1h", type: "frontend", critical: true },
          { id: "S3-24", label: "Listener online/offline + sync automatique à la reconnexion", time: "1h", type: "frontend", critical: true },
          { id: "S3-25", label: "API sync_queue backend — traitement file d'attente en batch", time: "1h30", type: "backend", critical: true },
          { id: "S3-26", label: "Tests sync — conflit de données / ordre FIFO / retry après échec", time: "1h30", type: "test", critical: true },
        ],
      },
      {
        day: "Ven", date: "J15", title: "Dashboard + Finitions + Deploy", duration: "8h",
        deliverable: "MVP complet déployé sur staging — prêt pour démonstration client",
        tasks: [
          { id: "S3-27", label: "Dashboard statistiques — Recharts (activité médicale, CA, stocks)", time: "2h", type: "frontend", critical: false },
          { id: "S3-28", label: "Pages consultation + labo + imagerie (Frontend)", time: "1h", type: "frontend", critical: false },
          { id: "S3-29", label: "Tests de charge : 100 requêtes simultanées isolation hospital_id", time: "1h", type: "test", critical: true },
          { id: "S3-30", label: "Audit sécurité : vérifier TOUS les endpoints ont hospital_id filtré", time: "1h", type: "security", critical: true },
          { id: "S3-31", label: "Documentation API complète (Postman + README développeur)", time: "1h", type: "docs", critical: false },
          { id: "S3-32", label: "Deploy staging final + smoke tests bout-en-bout", time: "1h", type: "devops", critical: true },
        ],
      },
    ],
  },
];

// Calcule les statistiques globales
export function getGlobalStats() {
  const allTasks = WEEKS.flatMap((w) => w.days.flatMap((d) => d.tasks));
  const byType = allTasks.reduce<Record<string, number>>((acc, t) => {
    acc[t.type] = (acc[t.type] || 0) + 1;
    return acc;
  }, {});
  return {
    total: allTasks.length,
    critical: allTasks.filter((t) => t.critical).length,
    byType,
  };
}

// Calcule les stats d'une semaine
export function getWeekStats(week: Week) {
  const allTasks = week.days.flatMap((d) => d.tasks);
  const byType = allTasks.reduce<Record<string, number>>((acc, t) => {
    acc[t.type] = (acc[t.type] || 0) + 1;
    return acc;
  }, {});
  return {
    total: allTasks.length,
    critical: allTasks.filter((t) => t.critical).length,
    byType,
  };
}

// Convertit "2h30" ou "45min" en minutes
export function parseTimeToMinutes(time: string): number {
  const hourMatch = time.match(/(\d+)h/);
  const minMatch = time.match(/(\d+)min/);
  return (hourMatch ? parseInt(hourMatch[1]) * 60 : 0) + (minMatch ? parseInt(minMatch[1]) : 0);
}

// Calcule le total d'heures d'un tableau de tâches
export function getTotalTime(tasks: Task[]): string {
  const total = tasks.reduce((acc, t) => acc + parseTimeToMinutes(t.time), 0);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m > 0 ? `${h}h${m}m` : `${h}h`;
}
