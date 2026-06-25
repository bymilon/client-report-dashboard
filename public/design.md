# Design System Specification — Client Report Dashboard

An open-source, high-density, React 19 and Tailwind CSS v4 enterprise SaaS database and report builder UI. This specification serves as both a human-developer reference and a prompt-injectable style guide for AI coding agents to replicate and extend the visual design system of the Client Report Dashboard.

---

## 1. Design Philosophy & Values

The Client Report Dashboard is designed around **Architectural Honesty** and a **Calm SaaS Aesthetic**. It deliberately avoids generic visual bloat, blue SaaS gradients, over-rounded "bubble" elements, heavy drop shadows, and high-contrast "neon" dark themes.

- **Restrained Rhythm**: Density is achieved through compact, deliberate spacing combined with highly legible typography, rather than squeezing content into crowded layouts.
- **Physicality and Tactile Feedback**: All clickable controls utilize a subtle border + shadow combination, accompanied by micro-transitions (`active:scale-[0.98]`) to emulate physical, tactile elements.
- **Calm Palette**: Neutral slates, soft off-whites, and deep teals reduce visual fatigue during prolonged database management and analysis tasks.

---

## 2. Design Tokens Reference

All design tokens are mapped strictly to CSS custom variables inside `src/index.css` using Tailwind v4 `@theme` bindings.

### 2.1 Color Palette

| Token Name | HEX Value | Visual Context |
| :--- | :--- | :--- |
| `bg` | `#f6f6f5` | Outer application workspace background |
| `sidebar` | `#f1f1f0` | Low-contrast left navigation rail background |
| `panel` | `#f7f7f6` | Intermediate workspace side panels and containers |
| `surface` | `#ffffff` | Elevated interactive cards, buttons, and canvas wrappers |
| `surface-soft` | `#f8f8f7` | Subtle inactive panel backgrounds |
| `border` | `#dededc` | Crisp, single-pixel separation lines |
| `border-soft` | `#e7e7e5` | Lower-contrast divider lines |
| `text` | `#181818` | High-contrast body and heading text |
| `text-muted` | `#6c6c69` | Secondary descriptions and labels |
| `text-subtle` | `#9b9b98` | Inactive controls and utility indicators |
| `primary` | `#24927d` | Deep responsive teal-green primary brand color |
| `primary-dark` | `#1f7f6d` | Hover states and deep visual focus bounds |
| `primary-light` | `#d7f2eb` | Interactive field tag background fills |
| `accent-orange` | `#f1a04d` | Highlight boundaries and chart indicator dots |

### 2.2 Typography & Scale

The layout leverages high-legibility sans-serif typefaces for user interface elements, combined with high-density monospace faces for data, metrics, and parameters.

- **Primary Sans-Serif**: `Inter`, Geist, system-ui, sans-serif
- **Data Monospace**: `JetBrains Mono`, `Fira Code`, monospace

```text
Title Header       ─── 18px (font-semibold, tracking-tight)
Standard Body      ─── 15px (font-normal / font-medium)
Labels & Pills     ─── 13px (font-medium)
Monospace Readings ─── 12px (font-mono, font-medium)
```

### 2.3 Radii & Borders

- **Border Width**: Fixed `1px` for all interactive cards, side panels, and controls. No opacity-based border overrides.
- **Border Radii**:
  - `rounded-control` (`10px`): Default buttons, segment selectors, dropdown triggers.
  - `rounded-[8px]`: Draggable field tags, axis elements.
  - `rounded-panel` (`12px`): Layout side columns and primary chart canvas blocks.
  - `rounded-pill` (`999px`): Visual state toggles and badge components.

### 2.4 Shadow & Elevation Tokens

Elevations avoid heavy outer ambient shadows, opting for inner crisp highlights to enhance structural readability:

- **Standard Button & Control**:
  `box-shadow: 0 1px 2px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)`
- **Teal Primary Button**:
  `box-shadow: 0 2px 6px rgba(18,113,95,0.28), inset 0 1px 0 rgba(255,255,255,0.22)`
- **Floating Overlays & Tooltips**:
  `box-shadow: 0 4px 12px rgba(0,0,0,0.08)`

---

## 3. App Shell & Layout Columns

The workspace is structured around a fixed-height desktop viewport layout (`1111px` target height) mapped to a rigid dual-column grid system:

```text
┌────────────────────────────────────────────────────────────────────────┐
│  Sidebar (Width: 283px)    │  Main Workspace (Width: 1280px)           │
│                            │ ┌───────────────────────────────────────┐ │
│  - Workspace Segments      │ │ TopBar Navigation (Height: 60px)      │ │
│  - Primary Navigation      │ ├───────────────────────────────────────┤ │
│  - Database Tree Views     │ │ PageHeader Options (Height: 62px)     │ │
│  - Support Utilities       │ ├───────────────────────────────────────┤ │
│                            │ │ ViewToolbar Filters (Height: 70px)    │ │
│                            │ ├───────────────────────────────────────┤ │
│                            │ │  Fields   │  Chart Canvas  │  Inspector │ │
│                            │ │ (285px)   │   (715px)      │  (280px)   │ │
│                            │ └───────────┴────────────────┴────────────┘ │
└────────────────────────────┴───────────────────────────────────────────┘
```

---

## 4. Component Standards & Behaviors

### 4.1 Buttons & Segmented Controls
- **Standard Button**: Styled with a solid white background, `#dededc` border, and `shadow-control`. On hover, the cursor must change to a pointer with subtle background dimming.
- **Primary Teal Button**: Uses an exact green-teal linear gradient: `linear-gradient(180deg, #2e9f88 0%, #238875 100%)`, styled with `shadow-primary`.
- **Segmented Toggle**: A container styled with a soft gray background (`#ececea`), where the active option is styled as an elevated white card using standard border radiuses.

### 4.2 Draggable Field Tags (`FieldPill`)
- **Pills**: Compact height of `28px`, background color `#d9f3ec`, and deep teal text color `#0f7464`.
- **Interactions**: Features a small hoverable closing cross (`X`) icon on the right, providing direct dimension removals.

### 4.3 Custom Scrollbar Implementation
Scrollable panels (such as side columns and tree containers) use low-profile custom scrollbars to maintain visual density:
- **Dimensions**: Fixed at `6px` width and height.
- **Color Mappings**: Transparent background tracks with `#dededc` thumb colors, transitioning to `#c4c4c1` on active mouse hovers.

---

## 5. Editorial Chart Canvas Specifications

The main database visualizer uses bespoke HTML/CSS layouts that avoid default, generic chart-library renders:

- **Plot Grid Lines**: A structured 7-column, 8-row grid using thin dashed borders (`1px dashed #dfdfdc`).
- **Teal Pillars**: Rendered with top-rounded corners (`rounded-t-[9px]`) using the primary gradient (`from-[#2fa189] to-[#228773]`).
- **Peak Highlights**: Small orange circles (`#f1a04d`, diameter `10px`) positioned exactly centered above each column to represent peak thresholds.
- **X-Axis Rotated Labels**: Text labels are rotated exactly `-90` degrees (`-rotate-90 origin-right whitespace-nowrap`) to allow dense column alignments without text overlaps.
- **Floating Tooltips**: On-hover overlays containing key details, styled as white cards with clean borders and soft drop shadows, popping in with a smooth fade-in transition.

---

## 6. Implementation Checklist for AI Agents

When importing this system, confirm that:
1. No pure black `#000000` or heavy default shadows are used.
2. Icon components strictly utilize Lucide React references.
3. Interactive buttons implement tactile scale feedback (`active:scale-[0.98]`).
4. Typography strictly pairs Inter with monospace readings.
5. All layout margins, borders, and paddings align to the pixel-perfect app shell grid spec.
