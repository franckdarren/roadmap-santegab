# 🏥 SANTÉGAB — Roadmap Interactive

> Plan d'implémentation du Système d'Information Hospitalier SANTÉGAB  
> Stack : Next.js 14 · TypeScript strict · Tailwind CSS · Shadcn/UI

---

## 📋 Description

Application web interactive affichant la roadmap d'implémentation sur 3 semaines du projet SANTÉGAB (SIH multi-structures Gabon).

**Fonctionnalités :**
- Navigation entre les 3 semaines
- Accordion par jour avec toutes les tâches détaillées
- Indicateurs de tâches critiques (⚡)
- Légende des types de tâches (backend, frontend, tests, etc.)
- Statistiques globales et par semaine
- Design responsive mobile/desktop
- Mode sombre par défaut

---

## 🚀 Installation et développement local

### Prérequis
- Node.js >= 18.x
- npm >= 9.x (ou pnpm/yarn)

### Étape 1 — Cloner le repo

```bash
git clone https://gitlab.com/santegab/roadmap.git
cd santegab-roadmap
```

### Étape 2 — Installer les dépendances

```bash
npm install
```

### Étape 3 — Variables d'environnement

Pour cette application (roadmap statique), aucune variable d'environnement n'est requise.

Si tu ajoutes des fonctionnalités backend plus tard :
```bash
# Copie le fichier exemple
cp .env.example .env.local

# Modifie les valeurs selon ton environnement
```

### Étape 4 — Lancer en développement

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

### Étape 5 — Vérification TypeScript

```bash
npm run type-check
```

### Étape 6 — Lint

```bash
npm run lint
```

---

## 🏗 Structure du projet

```
santegab-roadmap/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Page principale (Server Component)
│   │   ├── layout.tsx        # Layout racine (fonts, metadata)
│   │   └── globals.css       # Styles globaux + animations
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   └── badge.tsx     # Composant Badge (Shadcn/UI)
│   │   └── roadmap/
│   │       ├── RoadmapPage.tsx  # Composant principal (état)
│   │       ├── Header.tsx       # En-tête avec stats globales
│   │       ├── WeekTabs.tsx     # Navigation semaines
│   │       ├── WeekPanel.tsx    # Panneau d'une semaine
│   │       ├── DayCard.tsx      # Carte d'un jour (accordion)
│   │       ├── TaskBadge.tsx    # Badge d'une tâche
│   │       └── Legend.tsx       # Légende des types
│   │
│   ├── data/
│   │   └── roadmap.ts        # DONNÉES COMPLÈTES + types TypeScript
│   │
│   └── lib/
│       └── utils.ts          # Fonction cn() pour Tailwind
│
├── tailwind.config.ts        # Config Tailwind + couleurs SANTÉGAB
├── tsconfig.json             # TypeScript strict
├── next.config.js            # Config Next.js
├── postcss.config.js         # PostCSS (Tailwind)
├── vercel.json               # Config déploiement Vercel
└── package.json
```

---

## 🏭 Build de production

```bash
# Build complet
npm run build

# Tester le build en local
npm run start
```

Vérifie qu'il n'y a aucune erreur TypeScript ni erreur de build.

---

## 🚀 Déploiement sur Vercel

### Option A — Via la CLI Vercel (recommandé pour solo dev)

#### 1. Installer la CLI Vercel

```bash
npm i -g vercel
```

#### 2. Se connecter à Vercel

```bash
vercel login
```

#### 3. Premier déploiement (staging/preview)

```bash
vercel
```

Réponds aux questions :
- **Set up and deploy "santegab-roadmap"?** → Y
- **Which scope?** → ton compte ou équipe
- **Link to existing project?** → N (premier déploiement)
- **Project name** → `santegab-roadmap`
- **Directory** → `./` (racine)

#### 4. Déploiement en production

```bash
vercel --prod
```

Ton app est maintenant accessible sur : `https://santegab-roadmap.vercel.app`

---

### Option B — Via l'interface Vercel (sans CLI)

1. Va sur [vercel.com](https://vercel.com) → "New Project"
2. Importe ton repo GitLab :
   - Vercel supporte GitLab via OAuth
   - Ou fais un push sur GitHub si tu préfères
3. **Framework Preset** → Next.js (détecté automatiquement)
4. **Build Command** → `npm run build` (déjà dans vercel.json)
5. **Output Directory** → `.next` (déjà configuré)
6. Clique **Deploy**

---

### Option C — Déploiement automatique via GitLab CI/CD

Crée `.gitlab-ci.yml` à la racine :

```yaml
# .gitlab-ci.yml
stages:
  - lint
  - build
  - deploy

# ── Lint + TypeScript check ──
lint:
  stage: lint
  image: node:18-alpine
  cache:
    paths:
      - node_modules/
  before_script:
    - npm ci
  script:
    - npm run lint
    - npm run type-check
  only:
    - merge_requests
    - main
    - dev

# ── Build Next.js ──
build:
  stage: build
  image: node:18-alpine
  cache:
    paths:
      - node_modules/
      - .next/cache/
  before_script:
    - npm ci
  script:
    - npm run build
  artifacts:
    paths:
      - .next/
    expire_in: 1 hour
  only:
    - main
    - dev

# ── Deploy sur Vercel (production) ──
deploy_production:
  stage: deploy
  image: node:18-alpine
  before_script:
    - npm install -g vercel
  script:
    - vercel --prod --token=$VERCEL_TOKEN --yes
  environment:
    name: production
    url: https://santegab-roadmap.vercel.app
  only:
    - main

# ── Deploy preview (staging) ──
deploy_preview:
  stage: deploy
  image: node:18-alpine
  before_script:
    - npm install -g vercel
  script:
    - vercel --token=$VERCEL_TOKEN --yes
  environment:
    name: staging
  only:
    - dev
```

**Variables GitLab CI à configurer :**
- `VERCEL_TOKEN` → Récupère depuis vercel.com → Settings → Tokens
- `VERCEL_ORG_ID` → Dans `.vercel/project.json` après `vercel login`
- `VERCEL_PROJECT_ID` → Dans `.vercel/project.json`

---

## 🛡 Bonnes pratiques

### TypeScript strict
Le projet utilise TypeScript en mode strict. Toutes les données sont typées dans `src/data/roadmap.ts`.

### Ajout d'un nouveau composant Shadcn/UI
```bash
# Exemple : ajouter le composant Accordion
npx shadcn-ui@latest add accordion
```

### Modifier les données de la roadmap
Tout est centralisé dans `src/data/roadmap.ts`. Modifie les tableaux `WEEKS` pour ajouter/modifier des tâches.

---

## 📦 Dépendances clés

| Package | Version | Usage |
|---------|---------|-------|
| next | 14.2.5 | Framework React |
| tailwindcss | ^3.4 | Styles utilitaires |
| lucide-react | ^0.263 | Icônes |
| clsx | ^2.1 | Conditionnement classes |
| tailwind-merge | ^2.4 | Résolution conflits Tailwind |
| class-variance-authority | ^0.7 | Variantes composants |

---

## 🔄 Workflows courants

```bash
# Développement local
npm run dev

# Vérifier les types avant commit
npm run type-check

# Build et tester en prod locale
npm run build && npm run start

# Deploy staging
vercel

# Deploy production
vercel --prod
```

---

*SANTÉGAB · SIH Multi-structures · Gabon*
