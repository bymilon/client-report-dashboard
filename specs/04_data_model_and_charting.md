# Specification-Driven Development (SDD) — Data Model & Charting

**Document ID:** SPEC-004  
**Author:** Senior Principal AI Coding Agent Engineering Manager  
**Status:** APPROVED  
**Related GitHub Issue:** [#4 - Interactive Chart Canvas with Bespoke Renderings](https://github.com/bymilon/client-report-dashboard/issues/4)

---

## 1. Executive Summary

This document specifies the TypeScript data schemas, metric aggregates, and visual rendering calculations for the custom analytical charting components of the **Client Report Dashboard**. The application relies on standard React state rendering combined with custom layout metrics to achieve an editorial, hand-positioned aesthetic that outperforms generic out-of-the-box charting libraries.

---

## 2. Core TypeScript Interfaces (`src/types.ts`)

All dataset representations, database entities, and config systems are strictly defined and typed.

```typescript
export type FieldType = 'text' | 'number' | 'date' | 'email' | 'id' | 'relation';

export interface DatabaseField {
  id: string;
  name: string;
  type: FieldType;
}

export interface DatabaseItem {
  id: string;
  name: string;
  color: 'purple' | 'blue' | 'green' | 'lime' | 'orange' | 'red' | 'pink';
  fields: DatabaseField[];
  children?: string[];
}

export interface ChartRecord {
  name: string;
  value: number;
}

export interface ChartConfig {
  measure: string;
  yAxis: string;
  xAxis: string;
  chartType: 'bar' | 'line' | 'pie' | 'area' | 'scatter' | 'combo';
  encodings: {
    color: string | null;
    size: string | null;
    label: string | null;
  };
  trendline: {
    exponential: boolean;
    linear: boolean;
  };
}
```

---

## 3. Data Transformations & Metric Aggregates

To dynamically calculate bar heights and coordinate positions inside the chart canvas, the component layer applies clean normalization helpers:

### 3.1 Maximum Value Boundaries
To prevent layout overflows when rendering varying dataset scales, maximum heights are calculated dynamically:
$$\text{Max Value} = \max(\text{Record Values}) \times 1.1$$
(Providing an extra $10\%$ buffer at the top of the chart coordinate map).

### 3.2 Dynamic Heights Normalization
The height of individual visual bars is mapped proportionally to the canvas plot area:
$$\text{Bar Height Percentage} = \left(\frac{\text{Record Value}}{\text{Max Value}}\right) \times 100$$

---

## 4. Editorial Chart Rendering Specifications

To guarantee photographic similarity to custom data analysis tools, standard flat library outputs are overridden with highly styled SVG/HTML overlays:

```text
  Y-Axis (8 rows)
   50 ┼────────────────────────────────────┐
      │  [Dot Indicator]                   │
      │       ● (#f1a04d)                  │
   40 ┼───────┃────────────────────────────┤  Plot Grid
      │       ┃                            │  (Dashed low-contrast borders)
      │  [Gradient Teal Column]            │
   30 ┼───────┃────────────────────────────┤
      │       ┃                            │
      │       ┃                            │
   20 ┼───────┃────────────────────────────┤
      │       ┃                            │
      │       ┃                            │
   10 ┼───────┃────────────────────────────┤
      │       ┃                            │
   00 ┼───────┸────────────────────────────┤
      └─────────[x-Axis Label]─────────────┘
          -90 Deg Rotated Text
```

### Visual Specifications:
- **Plot Area Gridlines**: Styled using `border-dashed border-[#dfdfdc]` with a fixed density (e.g. 7 vertical grid zones and 8 horizontal increments).
- **Teal Pillars**: Rendered as highly polished HTML columns with an exact CSS linear-gradient:
  - Gradient Source: `linear-gradient(180deg, #2fa189 0%, #228773 100%)`
  - Rounded top corners: `rounded-t-[9px]`.
  - Inner soft highlights to emulate premium material surfaces.
- **Top Indicator Dots**: Small `#f1a04d` circular markers (diameter `8px`) positioned perfectly centered above each pillar to highlight trend peak boundaries.
- **X-Axis Rotated Labels**: Text labels representing record dimensions are rotated exactly `-90` degrees (`-rotate-90 origin-right whitespace-nowrap`) to allow clean overlapping spacing on narrow widths.

---

## 5. Tooltip Interactive States

On-hover tooltips represent key client engagement features and must respond with strict micro-interactions:
- **Positioning**: Automatically centered directly above the hovered column element.
- **Animation**: Smooth transition using a CSS slide-and-fade formula (e.g., translation from `Y: 4px` to `Y: 0px` accompanied by a fading opacity transition).
- **Layout**: Structured with a small indicator tail, a clean white card background, a thin border `#e1e1df`, and a high-contrast label display.

---

## 6. Verification and Boundary Constraints

1. [ ] Check that dataset changes successfully recalculate the dynamic max boundaries.
2. [ ] Verify that tooltip elements remain safely bound inside the outer limits of the main Chart Canvas grid.
3. [ ] Confirm that rotated label tracking has sufficient margins to prevent cutoff boundaries on small screens.
