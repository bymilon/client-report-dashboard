# AI Coding Agent & Developer System Instructions

Welcome, Agent. This repository is optimized for **Specification-Driven Development (SDD)**. It contains a highly polished, high-density, React 19 and Tailwind CSS v4 enterprise SaaS report builder dashboard.

When you are tasked with extending, modifying, or implementing this codebase (or carrying its design language into a new repository), you **MUST** strictly adhere to the specifications and guidelines outlined in this document and the `/specs/` directory.

---

## 1. Quick Orientation

- **Core Spec Directory**: All architectural, structural, and visual specifications are stored in `/specs/`.
- **Primary Entrypoint**: `src/main.tsx` bootstrapping `src/App.tsx`.
- **Primary Styling & Tokens**: `src/index.css`. All custom theme tokens, scrollbars, and fonts are declared here using Tailwind v4 `@theme` variables.
- **Shared Types**: `src/types.ts` houses all database, charting, and configuration interfaces. No inline or duplicate type declarations.

---

## 2. Structural Module Boundaries

Do not consolidate unrelated panels. Keep them physically separated to respect token limits and facilitate targeted AI edits:

```text
src/
├── components/
│   ├── ui/         # Pure atomic components (Button, FieldPill, SegmentedControl)
│   ├── layout/     # Structural grid boundaries (Sidebar, TopBar)
│   └── dashboard/  # State-connected interactive containers (MainWorkspace, ChartCanvas, etc.)
```

---

## 3. Design System & Style Guide (For AI Replication)

If you are instructed to **"Fetch this repository and implement its design system,"** copy these rules exactly:

### 3.1 Color Token Variables
Always reference these CSS theme variables inside your styles instead of hardcoding raw HEX values:
- **Primary Accent**: `--color-dash-primary` (`#24927d`) - Deep responsive teal.
- **Background Slate**: `--color-dash-bg` (`#f6f6f5`) - Soft, high-contrast light off-white.
- **Sidebar Base**: `--color-dash-sidebar` (`#f1f1f0`) - Muted, low-contrast left-hand rail.
- **Panel Containers**: `--color-dash-panel` (`#f7f7f6`) - Interior panel background.
- **Borders**: `--color-dash-border` (`#dededc`) - Clean, crisp, single-pixel separation.
- **Accent Highlight**: `--color-dash-orange` (`#f1a04d`) - Editorial indicator dots.

### 3.2 Typography & Sizing Scale
- Use `Inter` (sans-serif) for general UI controls.
- Use `JetBrains Mono` or `Fira Code` (monospace) for raw data values, table records, and numbers.
- Main titles: `text-[18px] font-semibold tracking-tight`.
- Standard labels: `text-[13px] font-medium`.
- Data readouts: `text-[12px] font-mono`.

### 3.3 Interactive Cursors & Tactile Feedback
- Every clickable button, field tag, segmented tab, list item, or chart pillar **MUST** use `cursor-pointer`.
- Active buttons must utilize a physical tactile feedback feel using `active:scale-[0.98]` or custom micro-transitions.

### 3.4 Custom Scrollbar Signature
All scrollable panels must use our custom low-profile scrollbar. Do not let native browser scrollbars ruin the visual density:
```css
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background-color: var(--color-dash-border);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background-color: #c4c4c1;
}
```

---

## 4. Implementation Rules for AI Agents

1. **Unidirectional State Flow**: The state container resides strictly within `src/components/dashboard/MainWorkspace.tsx`. Do not store duplicate state lists in children; pass read-only parameters and dispatch adjustments via callbacks (`onMeasureChange`, etc.).
2. **Icon Restrictions**: Use **Lucide React** exclusively. Restrict sizes to `14px` or `16px` for layout consistency. Do not import custom SVGs unless explicitly specified.
3. **TypeScript Compliance**: Never use `any` to bypass linting. Run `npm run lint` (`tsc --noEmit`) frequently to verify your code before marking tasks as complete.
4. **Tailwind v4 Integration**: All styling must use Tailwind utility classes directly. Ensure correct theme bindings in `src/index.css`.
5. **No Visual Bloat**: Adhere strictly to the clean, breathable layout. Do not add unrequested status badges, simulated container ports, mock system logs, or visual indicators that clutter the clean margins.

---

## 5. Development Workflow & Commands

| Task | Command | Expected Outcome |
| :--- | :--- | :--- |
| **Linting Audits** | `npm run lint` | Exits with code `0`, no typescript or module resolution errors. |
| **Production Build** | `npm run build` | Compiles code into a static, optimized distribution folder (`/dist`). |
| **Prettier Formatting** | `npx prettier --write <file>` | Ensures beautiful, deterministic spacing of source files. |

---

*This document is the single source of truth for repository comprehension and agent compatibility.*
