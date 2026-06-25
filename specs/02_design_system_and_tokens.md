# Specification-Driven Development (SDD) — Design System & Tokens

**Document ID:** SPEC-002  
**Author:** Senior Principal AI Coding Agent Engineering Manager  
**Status:** APPROVED  
**Related GitHub Issue:** [#2 - Design Tokens, Typography, and Webkit Scrollbar Configuration](https://github.com/bymilon/client-report-dashboard/issues/2)

---

## 1. Executive Summary

This document specifies the exact design tokens, typography scales, spacing units, and custom styling rules that guarantee the photographic fidelity of the **Client Report Dashboard**. The design system adheres to a highly restrained, neutral aesthetic inspired by top-tier productivity tools, featuring smooth transitions, rounded corners, custom subtle scrollbars, and tactile shadow states.

---

## 2. Design Tokens Schema

All values listed below are configured through Tailwind CSS v4 variables in `src/index.css`. No local variations or custom un-tokenized HEX values are permitted.

### 2.1 Color Palette

```json
{
  "tokens": {
    "colors": {
      "bg": "#f6f6f5",
      "sidebar": "#f1f1f0",
      "panel": "#f7f7f6",
      "surface": "#ffffff",
      "surface-soft": "#f8f8f7",
      "surface-muted": "#eeeeed",
      "border": "#dededc",
      "border-soft": "#e7e7e5",
      "text": "#181818",
      "text-muted": "#6c6c69",
      "text-subtle": "#9b9b98",
      "icon": "#9a9a96",
      "primary": "#24927d",
      "primary-dark": "#1f7f6d",
      "primary-light": "#d7f2eb",
      "primary-text": "#0b6f5f",
      "accent-orange": "#f1a04d",
      "accent-purple": "#8c5fe8",
      "accent-blue": "#4d9fec",
      "accent-lime": "#c7c93a",
      "accent-red": "#ee6259",
      "accent-pink": "#ed5ca6"
    }
  }
}
```

---

## 3. Typography Specifications

The layout relies on clean, modern sans-serif typefaces for standard controls, and a mono-spaced font for data tables, metrics, and indicators.

- **Primary Sans-Serif Font Face**: `Inter`, Geist, system-ui, sans-serif.
- **Data/Code Monospace Font Face**: `JetBrains Mono`, `Fira Code`, monospace.

### Typography Scale and Weights:
- **Title / Page Header**: `18px` (`text-[18px]`), Weight: `600` (`font-semibold`), Letter Spacing: `tracking-tight`.
- **Primary Body Content**: `15px` (`text-[15px]`), Weight: `400`/`500` (`font-normal`/`font-medium`), Line Height: `leading-relaxed`.
- **Labels & Pills**: `13px` (`text-[13px]`), Weight: `500` (`font-medium`).
- **Data Values & Status Indicators**: `12px` (`text-[12px]`), Weight: `500` (`font-medium`), Family: `font-mono`.

---

## 4. Spacing, Borders, and Radii

To establish rhythm through structural contrast, layout elements are assigned exact spatial and radius metrics:

- **Border Width**: Strictly `1px` for all standard cards, buttons, and panels. No border lines should exceed `1px` or use opacity-based overrides unless explicitly specified.
- **Radius Mappings**:
  - `rounded-control` / `rounded-[10px]`: Standard buttons, input selectors, segment pills, dropdown boxes.
  - `rounded-[8px]`: Field tag pills, axis labels, small overlays, data cells.
  - `rounded-panel` / `rounded-[12px]`: Main panels (Chart Canvas, Inspector Panel, Left Sidebar Containers).
  - `rounded-pill` / `rounded-full`: Icon buttons, switch rails.

---

## 5. Shadow Tokens & Elevational Architecture

To support a "neumorphic-lite" appearance without creating messy gradients, elevations utilize a combination of outer drops and crisp inner highlights.

| Element Role | CSS Box-Shadow Specification | Token Name |
| :--- | :--- | :--- |
| **Standard Control / Button** | `0 1px 2px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)` | `shadow-control` |
| **Primary Action Button** | `0 2px 6px rgba(18,113,95,0.28), inset 0 1px 0 rgba(255,255,255,0.22)` | `shadow-primary` |
| **Interactive Card / Hover overlay** | `0 4px 12px rgba(0,0,0,0.08)` | `shadow-card-elevated` |

---

## 6. Scrollbars, Cursors, and Interaction Rules

### Webkit Custom Scrollbar specifications
All scrollbars across the application must be refined to fit the minimal aesthetic of the dashboard:
- **Width & Height**: Strictly `6px`.
- **Track**: Transparent background (`bg-transparent`) to avoid drawing thick gray lines next to panels.
- **Thumb**:
  - Color: Standard neutral border color (`var(--color-dash-border)`).
  - Radius: `4px` (`rounded-[4px]`).
  - Hover Color: Deepened gray `#c4c4c1` for visual responsiveness.

### Cursor Interactions
- **Action Items**: Buttons, segmented tabs, and field tags must strictly use `cursor-pointer`.
- **Chart Blocks**: Interactive chart columns must be styled with `cursor-pointer` to indicate drilldown or detail inspector capability.
- **Data Inputs / Text Labels**: Interactive fields and search blocks must utilize `cursor-text` or standard `cursor-default` as appropriate.
- **Disabled Actions**: `cursor-not-allowed` paired with an opacity reduction of `50%`.

---

## 7. Verification Checklist

1. [ ] Check that no default tailwind blue gradients are applied anywhere in the UI.
2. [ ] Validate that all active buttons utilize `cursor-pointer` on hover.
3. [ ] Verify that webkit scrollbars are styled as slim, low-contrast, custom scrollbars instead of browser-native scrolls.
4. [ ] Confirm that typography weights use `font-medium` or `font-semibold` to match the exact photographic weight of the visual design.
