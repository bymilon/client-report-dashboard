# Specification-Driven Development (SDD) — GitHub Issues Release Plan

**Document ID:** SPEC-005  
**Author:** Senior Principal AI Coding Agent Engineering Manager  
**Status:** APPROVED  
**Related GitHub Issue:** [#7 - Project Launch, Build Auditing, and OSS Release Readiness](https://github.com/bymilon/client-report-dashboard/issues/7)

---

## 1. Executive Summary

This document maps out the complete development lifecycle, project milestones, and launch strategies for the open-source release of the **Client Report Dashboard**. To align with modern open-source standards, we adopt a **GitHub Issues as the Single Source of Truth** pattern. Every technical deliverable, design adjustment, and refinement is linked directly to a structured, traceable issue card.

---

## 2. Traceability Map & Milestones

The launch is structured into three clear phases represented by high-level GitHub Issue milestones:

```text
Milestone 1: Core Layout Frame (Issues #1, #2)
      │
      ├── #1 Core App Scaffolding & Env Configuration
      └── #2 Design Tokens, Custom Typography & Scrollbars
      │
Milestone 2: Functional Workspaces (Issues #3, #4, #5)
      │
      ├── #3 Sidebar & Database Navigation Structure
      ├── #4 Interactive Chart Canvas with Bespoke Renderings
      └── #5 Column Inspector & Config Panel
      │
Milestone 3: Polish & Release (Issues #6, #7)
      │
      ├── #6 Micro-interactions & Cursor Refinements
      └── #7 Build, Lint, and Production Optimization
```

---

## 3. GitHub Issue Templates & Draft Cards

### [Issue #1] Core App Scaffolding and Environment Compliance
- **Milestone**: Phase 1 - Scaffolding
- **Label**: `architecture`, `setup`
- **Description**:
  Initialize the project layout and confirm total compatibility with container routing, Node environments, and build pipelines.
- **Tasks**:
  - [x] Configure `package.json` with correct ESM `type` mappings.
  - [x] Configure Vite 6 and Tailwind v4 core entry files.
  - [x] Set up standard port configuration binding exclusively to `0.0.0.0:3000`.
  - [x] Integrate `src/vite-env.d.ts` to prevent style module compilation mismatches.
- **Verification**: Run `npm run build` to confirm perfect compilation into `/dist`.

---

### [Issue #2] Design Tokens, Typography, and Webkit Scrollbar Configuration
- **Milestone**: Phase 1 - Scaffolding
- **Label**: `design-system`, `ui`
- **Description**:
  Establish the visual baseline and tokens to match the editorial "Airtable-like" dashboard brand.
- **Tasks**:
  - [x] Integrate primary "Inter" and monospace typography imports into `src/index.css`.
  - [x] Setup Tailwind design variables mapping custom soft gray borders and the primary teal color palette.
  - [x] Style smooth webkit scrollbars (width `6px`, transparent track, `#dededc` thumb) to eliminate standard browser scrollbar styling.
- **Verification**: Check viewport scrollbars to confirm perfect styling.

---

### [Issue #3] Reusable Core Components: Sidebar, Topbar, and Workspace Scaffolding
- **Milestone**: Phase 2 - Features
- **Label**: `component`, `layout`
- **Description**:
  Construct the global layout containers defining responsive desktop columns.
- **Tasks**:
  - [x] Build left navigation Sidebar container (width `283px`, color `#f1f1f0`) with expandable database tree items.
  - [x] Build Main Workspace header (Topbar, breadcrumb navigation, utility action icons).
  - [x] Build Left-hand Dataset Fields panel (width `285px`, listing data items and permission switches).
- **Verification**: Assert that layout bounds perfectly match design grid allocations.

---

### [Issue #4] Interactive Chart Canvas with Bespoke Renderings
- **Milestone**: Phase 2 - Features
- **Label**: `feature`, `interactive`
- **Description**:
  Build the central analytical interface displaying interactive column summaries.
- **Tasks**:
  - [x] Build flexible Chart Canvas panel with dynamic normalization and metric bounds logic.
  - [x] Create the editorial bar-chart style columns featuring clean teal linear gradients, rounded corners, and peak indicator dots.
  - [x] Implement smooth hover tooltips with custom slide-and-fade layouts.
- **Verification**: Validate bar animations and correct positioning of hovering indicators.

---

### [Issue #5] Column Inspector and Configuration Panel
- **Milestone**: Phase 2 - Features
- **Label**: `feature`, `interactive`
- **Description**:
  Add right-hand analytical customization panel controlling visualization dimensions.
- **Tasks**:
  - [x] Build right-hand inspector panel (width `280px`, color `#f7f7f6`).
  - [x] Create custom grid selectors allowing users to toggle representation types (Bar, Line, Area).
  - [x] Set up configuration selectors mapping custom dataset coordinates (SUM calculations, X-Axis labels, Trendline modes).
- **Verification**: Confirm that modifying inspector settings successfully triggers recalculation callback states.

---

### [Issue #6] Interactive Micro-interactions and Cursor Refinements
- **Milestone**: Phase 3 - Polish
- **Label**: `ux`, `animation`
- **Description**:
  Refine and polish interactive cursors, focus rings, hover indicators, and tactile feedback.
- **Tasks**:
  - [x] Enforce `cursor-pointer` across all buttons, segmented controls, database lists, and chart pillars.
  - [x] Implement custom click offsets (`active:shadow-inner active:bg-[#f6f6f6]`) to emulate tangible mechanical buttons.
  - [x] Set up strict `focus-visible` ring behaviors for clean keyboard navigation accessibility.
- **Verification**: Conduct manual interface audits to guarantee visual responsiveness.

---

### [Issue #7] Project Launch, Build Auditing, and OSS Release Readiness
- **Milestone**: Phase 3 - Polish
- **Label**: `release`, `documentation`
- **Description**:
  Prepare the entire repository for publication on GitHub under open-source licenses.
- **Tasks**:
  - [x] Update project packages to latest safe, stable boundaries.
  - [x] Clear unused imports, unnecessary modules, and testing residues to minimize repository size.
  - [x] Compile robust `README.md` documentation outlining architectural blueprints and design choices.
  - [x] Run full linter checks and local builds to verify production stability.
- **Verification**: Confirm clean passes on both `npm run lint` and `npm run build`.
