# GateKeeper Enterprise

> **Enterprise Stage-Gate Project Assurance & Compliance Intelligence Platform**  
> Built for multi-framework governance across **GDPR & Privacy**, **Security Baseline**, **AI Governance**, **Cloud Infrastructure**, and **Enterprise PMO**.

GateKeeper Enterprise is an AI-assisted stage-gate assurance and compliance review platform developed under [Tactical Scale](https://www.tactical-scale.com). It helps assurance teams, Senior Responsible Owners (SROs), Data Protection Officers (DPOs), and engineering leads inspect project documentation, evaluate regulatory and architectural readiness, track remediation controls, and generate audit-ready executive dossiers before critical delivery gates.

---

## Purpose

Major enterprise technology, data, and AI initiatives often encounter late-stage audit failures because privacy, security, and delivery risks remain buried across fragmented architecture documents and spreadsheets. GateKeeper Enterprise unifies the assurance lifecycle in one workspace:

- **Continuous Stage-Gate Readiness**: Evaluate initiatives across Gate 0 through Gate 3 (Strategic Scoping, Architecture & DPIA Readiness, Pre-Deployment Security & Privacy Audit, and Production Go-Live Sign-Off).
- **Multi-Framework Governance**: Assess projects against GDPR (Articles 5, 6, 17, 25, 32, 35, and 46), SOC 2 Type II, ISO 27001, EU AI Act / ISO 42001, Cloud Zero-Trust controls, and Enterprise PMO 5-Case benchmarks.
- **Evidence-Backed Auditability**: Maintain a persistent, traceable record of requirement check-offs, status transitions, reviewer discussions, and executive sign-off reports.

---

## Key Features

- **Executive Portfolio Hub (`/` & `/dashboard`)**: High-level portfolio assurance scorecard with framework scoping, review status distribution charts, audit findings trend analytics, upcoming gateway deadlines, peer benchmarking, and organization profile onboarding.
- **Persistent Workspace Command Bar**: Always-accessible top workspace bar for instant project switching, one-click reload of the previously audited project, new project ingestion, and real-time active session synchronization across sessions.
- **Project Assurance Console (`/project-dashboard`)**: Initiative-level dashboard displaying 5 Quality Pillars benchmark scoring, compliance breakdown charts, critical risk matrices, activity logs, and AI-generated executive assurance briefings.
- **Compliance Tracker & Audit Trail (`/compliance-tracker`)**: Requirement-by-requirement verification checklist supporting status transitions (`Compliant`, `In Progress`, `Flagged`, `N/A`), visual status transition timelines, threaded team discussion comments, global activity logging, and publication-grade CSV and PDF dossier exports.
- **AI Compliance Evaluation & Findings (`/results`)**: Automated evaluation of project specifications and architecture descriptions using structured JSON schemas with risk severity ratings, regulatory citations, remediation actions, and reviewer feedback ratings.
- **Document Bundle Ingestion & PDF Inspection (`/file-viewer`)**: Upload project documentation bundles to Firebase Storage and inspect PDFs directly in the browser via an integrated PDF canvas viewer with citation navigation.

---

## Architecture

GateKeeper Enterprise is structured as a full-stack TypeScript application powered by Next.js, the Google Gen AI SDK, and Firebase:

```text
├── frontend/
│   ├── pages/
│   │   ├── index.tsx & dashboard.tsx   # Portfolio Assurance Hub
│   │   ├── project-dashboard.tsx       # Project Assurance Console
│   │   ├── compliance-tracker.tsx      # Requirement Checklist, Comments & Timeline
│   │   ├── results.tsx                 # AI Evaluation Findings & Citations
│   │   ├── file-viewer.tsx             # In-Browser PDF Evidence Inspector
│   │   ├── privacy-policy.tsx          # Platform Privacy Notice
│   │   └── api/                        # Next.js API Routes
│   │       ├── evaluate.ts             # Structured AI compliance evaluation
│   │       ├── generate-briefing.ts    # Executive gate determination narrative
│   │       ├── upload_file.ts          # Validated document upload to Firebase Storage
│   │       ├── get_items/[uuid].ts     # Verified storage redirect & PDF proxy
│   │       ├── item/                   # Firestore entity query endpoints
│   │       ├── related/                # Relational cross-collection queries
│   │       ├── compliance_requirements.ts
│   │       ├── compliance_comments.ts
│   │       ├── rate.ts, health.ts, info.ts, user.ts
│   ├── components/                     # Dashboards, charts (Recharts/D3), modals, PDF viewer
│   ├── context/                        # Organization profile & active project session state
│   ├── lib/
│   │   ├── firebase.ts                 # Firestore/Storage client with collection allowlisting
│   │   └── seedData.ts                 # Governance frameworks & baseline assurance schemas
│   └── utils/                          # PDF/CSV dossier exporters, API & priority helpers
├── firebase-blueprint.json             # Canonical Firestore entity & collection schema
├── firestore.rules                     # Hardened Cloud Firestore security rules
├── CHANGELOG.md                        # Versioned release history
└── LICENSE                             # MIT License (including upstream copyright notice)
```

### Core Stack

| Layer | Technologies |
| :--- | :--- |
| **Web Framework & UI** | Next.js 14 (Pages Router), React 18, TypeScript, Tailwind CSS, Material UI, Framer Motion |
| **Data Visualization & Export** | Recharts, D3, AG Grid, `pdfjs-dist`, `jspdf`, `jspdf-autotable` |
| **AI Engine** | `@google/genai` TypeScript SDK (`gemini-4-hydrogen`) via server-side API routes |
| **Database & Storage** | Google Cloud Firestore & Firebase Storage |

### Security & Governance Controls

- **Hardened Firestore Rules (`firestore.rules`)**: Default-deny on unmapped collections, strict document ID pattern validation, payload key-count bounds, and status enum enforcement.
- **Collection Allowlisting**: Server and client Firestore helpers validate every collection name against an explicit allowlist before querying.
- **API Hardening**: Verified HTTPS origin allowlisting (`firebasestorage.googleapis.com` and `storage.googleapis.com`) on document redirects to prevent open redirects/SSRF, MIME-type allowlisting and filename sanitization on uploads, and strict HTTP security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-XSS-Protection`, and disabled `X-Powered-By`).

---

## Local Setup

### Prerequisites

- **Node.js** 20 or later
- **npm** 10 or later
- A **Google Gemini API key** for live compliance evaluations and executive briefings
- A **Firebase project** with Cloud Firestore and Firebase Storage enabled

### 1. Install Dependencies

```bash
npm install
npm install --prefix frontend
```

### 2. Configure Environment Variables

Create a `.env.local` file inside `frontend/` (git-ignored) and set your Gemini API key (with an optional `GEMINI_MODEL` override, which defaults to `gemini-4-hydrogen`):

```bash
GEMINI_API_KEY=your_gemini_api_key
# Optional: override default model (defaults to gemini-4-hydrogen)
# GEMINI_MODEL=gemini-4-hydrogen
```

> Never commit API keys or `.env*` files. All `.env*` files are excluded via `.gitignore`.

### 3. Configure Firebase

Provide your Firebase web application configuration in `frontend/firebase-applet-config.json` (git-ignored to avoid committing project identifiers):

```json
{
  "apiKey": "<firebase-web-api-key>",
  "authDomain": "<project-id>.firebaseapp.com",
  "projectId": "<project-id>",
  "storageBucket": "<project-id>.firebasestorage.app",
  "messagingSenderId": "<sender-id>",
  "appId": "<app-id>",
  "firestoreDatabaseId": "(default)"
}
```

Deploy the Firestore security rules from `firestore.rules` to your Firebase project before running in production.

### 4. Run the Application

```bash
# Development server (http://localhost:3000)
npm run dev

# Production build & start
npm run build
npm run start

# Lint check
npm run lint
```

---

## Attribution & License

### Upstream Attribution

GateKeeper Enterprise builds upon and was originally inspired by **[IPA Scout](https://github.com/i-dot-ai/scout)**, an open-source assurance review tool created by **i.AI** (the Incubator for Artificial Intelligence, UK Government Cabinet Office / DSIT) for the **Infrastructure and Projects Authority (IPA)**.

While the original IPA Scout project was implemented as a Python/PostgreSQL/Docker prototype focused on UK government infrastructure gate workbooks, GateKeeper Enterprise has been re-architected into a full-stack TypeScript/Next.js, Google Gemini, and Cloud Firestore enterprise compliance and stage-gate assurance platform supporting GDPR, Security Baseline, AI Governance, Cloud Infrastructure, and Enterprise PMO workflows.

### License

This repository retains the upstream **MIT License** in full compliance with its terms, including the original copyright notice (`Copyright (c) 2024 i.AI`). See [`LICENSE`](./LICENSE) for the full license text and [`CHANGELOG.md`](./CHANGELOG.md) for the complete history of modifications.
