# Specification-Driven Development (SDD) — Component Specifications

**Document ID:** SPEC-003  
**Author:** Senior Principal AI Coding Agent Engineering Manager  
**Status:** APPROVED  
**Related GitHub Issue:** [#3 - Reusable Core Components: Sidebar, Topbar, and Workspace Scaffolding](https://github.com/bymilon/client-report-dashboard/issues/3)

---

## 1. Executive Summary

This document provides detailed design specifications, property definitions, states, and interactive behaviors for all modular React components of the **Client Report Dashboard**. Every component must be built as a clean, single-responsibility module, using TypeScript types declared in `src/types.ts`.

---

## 2. Layout & Shell Components

### 2.1 `App` / `AppShell`
- **Role**: Coordinates the outer viewport constraints and mounts the layout system.
- **Visual Target**: A full-bleed layout utilizing a desktop-first dual-column grid.
- **Constraints**: Height restricted to `100vh` or fixed `1111px` for high-density rendering. No vertical overflow is allowed on the main wrapper.

### 2.2 `Sidebar`
- **Location**: Left sidebar (`width: 283px`).
- **Background**: Soft gray-neutral background (`#f1f1f0`) separated by a single-pixel border (`border-r border-dash-border`).
- **Internal Modules**:
  - **Workspace Toggle**: Controls context switching between *Workspace* and *Personal* dashboards. Uses `SegmentedControl` with rounded `10px` pill styling.
  - **Primary Navigation**: Links for "Home", "Search", "AI agents", "Inbox". Items have height `34px`, font size `15px`, and standard icon layouts.
  - **Database Tree View**: Expands or collapses custom workspaces. Nested tree components display individual collections ("Users", "Team", "Clients", "Project", etc.) with custom decorative accent colored circles (e.g. purple, blue, green, lime, orange, red, pink).
  - **Bottom Navigation**: Links for "Help and support" and "Settings".

### 2.3 `TopBar`
- **Location**: Header block of the Main Workspace (`height: 60px`).
- **Visuals**: Border at bottom, containing breadcrumbs ("Home / Client report"), custom interactive icons, and visual control buttons.
- **Actions Included**: Link sharing, favoriting, options drawer, user guide panel, and a "Finish" status pill.

---

## 3. Main Workspace Feature Panels

### 3.1 `DataFieldsPanel`
- **Location**: First interior column of Main Workspace (`width: 285px`).
- **Role**: Displays fields and collections associated with the active dataset.
- **Interactive States**:
  - **Source Data Toggle**: Switches baseline access control permissions ("Allow all users to view data").
  - **Data Fields List**: Displays clickable, draggable labels (e.g., *Count of records*, *Created by*, *Creation date*, *Email*, *Modification date*, *Name*, *Public ID*, *Rank*). Each label contains a small data-type indicator icon (text, hash, calendar, layer) on the left.
  - **Add Fields Button**: Styled as a clean text button with a plus icon.

### 3.2 `ChartCanvas`
- **Location**: Main visual workspace panel (`width: 715px`).
- **Role**: Main visual representation of the active analytical dataset.
- **Interactive States**:
  - **Measure Selector & Axis Markers**: Pill controls that toggle metric aggregates (e.g., "Measure: Rank", "Y-Axis: SUM(Rank)", "X-Axis: Name").
  - **Interactive Bar Chart**: Columns represent discrete values (e.g., "Client project", "Cloud vault inc", "Insight analytics"). Columns are colored in the primary teal gradient (`from-[#2fa189] to-[#228773]`), topped with an elevated orange marker dot (`#f1a04d`).
  - **Tooltip System**: Hovering over any column displays an elegant white floating card containing exact name and value summaries with soft drop shadows. Hover states must trigger smooth cursor feedback.
- **Constraints**: Scalable utilizing standard canvas sizing best practices (ResizeObserver).

### 3.3 `ChartInspector`
- **Location**: Right-hand configuration panel (`width: 280px`).
- **Role**: Controls representation styles, trendlines, and metrics.
- **Controls Supported**:
  - **Chart Type Selectors**: Custom grid buttons mapping representations (Bar, Line, Pie, Area, Scatter, Combo). Selected item features a light border and subtle elevation shadow.
  - **Axis Alignments**: Selectors mapping metrics to dimensions.
  - **Trendline Toggles**: Sliders/switches enabling "Linear" or "Exponential" trend regression plots.

---

## 4. Atomic UI Components

### 4.1 `Button`
- **Properties**:
  ```typescript
  interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'segmented';
    iconOnly?: boolean;
    size?: 'sm' | 'md' | 'lg';
  }
  ```
- **Styling Rules**:
  - **Primary**: Teal-green gradient, white text, subtle inner shadow.
  - **Secondary**: White background, soft gray border, muted text.

### 4.2 `FieldPill`
- **Properties**:
  ```typescript
  interface FieldPillProps {
    label: string;
    type?: 'text' | 'number' | 'date' | 'email' | 'id';
    onClose?: () => void;
  }
  ```
- **Styling Rules**: Teal tint background (`#d9f3ec`), deep teal text (`#0f7464`), small closing cross icon on the right, rounded `8px`.

### 4.3 `SegmentedControl`
- **Properties**:
  ```typescript
  interface SegmentedControlProps {
    options: string[];
    value: string;
    onChange: (value: string) => void;
  }
  ```
- **Styling Rules**: Soft gray rail background, active state features a white elevated pill with a crisp border, supporting a highly smooth tab sliding transition.

---

## 5. Accessibility, Focus States & Constraints

1. **Focus Rings**: Standard keyboard navigation must trigger high-contrast, double-layered focus rings (`focus-visible:ring-2 focus-visible:ring-dash-primary focus-visible:outline-none`).
2. **Tab Navigation**: Input controls must preserve natural chronological tab indexes throughout the dashboard layout.
3. **Contrast Guidelines**: Small text values must use high-contrast text color combinations to maintain crisp readability on small monitors.
