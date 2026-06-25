# Specification-Driven Development (SDD) — System Architecture

**Document ID:** SPEC-001  
**Author:** Senior Principal AI Coding Agent Engineering Manager  
**Status:** APPROVED  
**Related GitHub Issue:** [#1 - Core Architecture Scaffolding and Environment Compliance](https://github.com/bymilon/client-report-dashboard/issues/1)

---

## 1. Executive Summary

This document defines the high-level system architecture, directory boundaries, state-management paradigms, and environment configuration rules for the **Client Report Dashboard** application. As a client-side Single Page Application (SPA) designed to resemble highly polished data tools like Airtable and Notion, the codebase must adhere to strict modular boundaries to facilitate both human developer comprehension and high-fidelity AI-native agent generation.

---

## 2. Core Tech Stack & Boundaries

The application is engineered as a highly optimized, fully type-safe, responsive desktop-first SPA.

| Layer | Technology | Key Constraints |
| :--- | :--- | :--- |
| **Runtime Environment** | Node.js (v18+) / Vite v6 | Port 3000 mapping, HMR disabled on dev platform, static build generation into `/dist`. |
| **Framework** | React 19 (TypeScript) | Functional components only, strict type safety, zero `any` usage, hooks-based local states. |
| **Styling** | Tailwind CSS v4 | Strict token matching, no external CSS files, no inline `style` tags (except dynamic heights). |
| **Iconography** | Lucide React | Consolidated imports at top level, size range restricted strictly to `14px`-`16px`. |
| **Bundler & Tooling** | Vite v6 / ESBuild / Prettier | Standardized configurations, absolute prevention of syntax or module-resolution errors. |

---

## 3. Directory Layout and Module Boundaries

To prevent token limits from causing incomplete code generation, code is distributed into highly modular, single-responsibility files.

```text
/
├── index.html                  # Main browser entry point
├── package.json                # Project dependencies and workspace scripts
├── tsconfig.json               # TypeScript compilation boundaries
├── vite.config.ts              # Bundler and Tailwind compilation rules
├── specs/                      # Specification-Driven Development documentation
│   ├── 01_system_architecture.md
│   ├── 02_design_system_and_tokens.md
│   ├── 03_component_specifications.md
│   ├── 04_data_model_and_charting.md
│   └── 05_github_issues_plan.md
└── src/
    ├── main.tsx                # React application bootstrapper
    ├── vite-env.d.ts           # Global type references for assets/styles
    ├── index.css               # Global styling entry, Tailwind imports, scrollbar styles
    ├── types.ts                # Consolidated shared TypeScript types and data models
    ├── lib/
    │   └── utils.ts            # Atomic helper utilities (e.g., class merging cn())
    └── components/
        ├── ui/                 # Reusable atomic controls (no state or layout assumptions)
        │   ├── Button.tsx
        │   ├── FieldPill.tsx
        │   └── SegmentedControl.tsx
        ├── layout/             # Scaffolding containers (defines the dashboard grid frame)
        │   ├── Sidebar.tsx
        │   └── TopBar.tsx
        └── dashboard/          # State-aware interactive features & data views
            ├── MainWorkspace.tsx
            ├── PageHeader.tsx
            ├── ViewToolbar.tsx
            ├── DataFieldsPanel.tsx
            ├── ChartCanvas.tsx
            └── ChartInspector.tsx
```

---

## 4. State Management & Data Flow Architecture

The dashboard is designed as a **Single-Source-of-Truth (SSOT)** flow. To preserve ease of debugging and avoid heavy context or third-party state boilerplates, we utilize a unified top-down React state model.

```
       [MainWorkspace State Container]
       ├── activeDatabase: DatabaseItem
       ├── activeView: 'Chart view' | 'New metric view'
       ├── selectedMeasure: string (e.g. 'Rank')
       ├── selectedXAxis: string (e.g. 'Name')
       └── chartData: ChartRecord[]
                     │
         ┌───────────┼───────────┐
         ▼           ▼           ▼
  [FieldsPanel] [ChartCanvas] [ChartInspector]
  (Read-only    (Interactive  (Interactive state controls:
   field list)   visualizer)   sets dimensions & measures)
```

### State Propagation Constraints:
1. **Unidirectional Flow**: Child components receive configuration and data parameters exclusively via `props`.
2. **Action Dispatching**: Updates to the configurations (such as modifying the selected X-Axis or changing a metric calculation) are passed back via high-level callbacks (`onMeasureChange`, `onXAxisChange`).
3. **No Local Mutability**: Child components must never mutate props directly.

---

## 5. Development and Build Verification Rules

To maintain high stability during development iterations:
- **Fast Linting**: Runs `npm run lint` (`tsc --noEmit`) to catch type-safety and import mismatches immediately.
- **Production Build Check**: Runs `npm run build` (`vite build`) to confirm compilation readiness.
- **Development Ingress**: Binds strictly to host `0.0.0.0` and port `3000` under all setups.

---

## 6. Verification and Compliance Protocols

| Objective | Verification Action | Expected Output |
| :--- | :--- | :--- |
| **Syntax Verification** | `npm run lint` | Successful clean pass, exit code 0 |
| **Bundling Check** | `npm run build` | Assets generated inside `/dist`, no unresolved dependencies |
| **Visual Accuracy** | Container Live Preview | Precise rendering of layout columns (283px sidebar, 1280px workspace) |
