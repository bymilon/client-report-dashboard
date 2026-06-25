# Client Report Dashboard

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub Repository](https://img.shields.io/badge/GitHub-client--report--dashboard-181717?logo=github)](https://github.com/bymilon/client-report-dashboard)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-v8-646CFF.svg)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6.svg)](https://www.typescriptlang.org/)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Donate-yellow.svg?style=flat&logo=buy-me-a-coffee)](https://buymeacoffee.com/milonspace)
[![X Follow](https://img.shields.io/badge/Follow-%40milonspace-black.svg?style=flat&logo=x)](https://x.com/milonspace)

![Client Report Dashboard](https://cr-dash.kernelmvp.com/github.jpg)

Client Report Dashboard is a calm, meticulous, and breathable enterprise SaaS database and report builder UI. Designed with a craftsman's approach, it leverages subtle gradients, soft pill radiuses, and bespoke spacing to present dense data without visual clutter.

Developed and maintained by **Milon Biswas** ([@milonspace on X](https://x.com/milonspace)).

---

## Tech Stack & Key Choices

Client Report Dashboard uses a lightweight, highly performant, and polished UI architecture:

- **Frontend**: Single Page Application built on **React 19**, styled utilizing **Tailwind CSS v4** with a highly constrained and custom design token system.
- **Component Architecture**: Modular UI primitives built natively to eliminate standard generic flat SaaS templates.
- **Icons & Assets**: Accessible, crisp iconography powered by **Lucide React**.
- **Build System**: Fast compilation, asset optimization, and hot module replacement provided by **Vite**.

---

## Architectural Blueprint

### 1. Modular UI Primitives

Rather than relying on heavy pre-styled component libraries, the dashboard constructs its own robust primitives mapped to a calm enterprise SaaS aesthetic.
Code is structured by layout responsibilities and feature boundaries:

```text
src/
├── components/
│   ├── dashboard/    # Complex UI islands (ChartCanvas, Inspector, DataFieldsPanel)
│   ├── layout/       # Core app scaffolding (Sidebar, TopBar)
│   └── ui/           # Atomic, reusable controls (Button, FieldPill, SegmentedControl)
```

### 2. Craftsmanship over Defaults

All layout and styling rules rigidly enforce "Architectural Honesty." The UI avoids futuristic neon interfaces, over-rounded elements, heavy shadows, and drenched high-contrast layouts.

- **Restrained Color Strategy**: Soft off-white backgrounds with a single deep teal primary action color.
- **Custom Shadows**: Soft neumorphic-lite controls utilizing precise `1px` white inner highlights over low-opacity drop shadows.
- **Dense yet Breathable**: An exact dashboard feel inspired by premium data tools like Airtable and Notion.

---

## AI-Native Development & DX (Google AI Studio)

Client Report Dashboard is developed and validated within **Google AI Studio**, leveraging its cloud developer sandbox and advanced **AI Coding Agent** as the primary automation engine. The codebase is architected with strict discipline that optimizes both human understanding and agentic reasoning:

- **Token-Driven UI**: All colors, shadows, border radiuses, and spatial measurements are defined through strict token mappings, allowing the AI to generate pixel-accurate components.
- **Isolated Modularity**: Components are cleanly separated, meaning the AI agent can read, test, and write specific sections (like the sidebar or chart canvas) without breaking the wider layout.
- **Predictable Visuals**: By operating strictly against a defined design system, the agent creates highly consistent layouts free of generic "AI slop."

---

## Support & Sponsorship

If you find this dashboard valuable as a UI reference or starting point, support us and follow our growth journey:

- **GitHub Repository**: Star and contribute directly at [github.com/bymilon/client-report-dashboard](https://github.com/bymilon/client-report-dashboard).
- **Donate / Invest**: Support open-source tool development by buying me a coffee at [buymeacoffee.com/milonspace](https://buymeacoffee.com/milonspace) to keep development energetic.
- **Social Connects**:
  - **X (Twitter)**: Follow us at [@milonspace](https://x.com/milonspace) for fast tech updates.
  - **Instagram**: Stay updated with our product updates at [@withmilon](https://www.instagram.com/withmilon).
  - **Threads**: Join the daily engineering conversations at [@withmilon on Threads](https://www.threads.com/@withmilon).
- **Consulting**: Reach out at [@milonspace](https://x.com/milonspace) if your company needs custom React dashboards, UI system architecture, or high-performance SPA setups.

---

## Quick Start & Scripts

### Prerequisites

- **Node.js**: `v18.x` or higher
- **Package Manager**: npm (Standard)

### Setup & Run

1. Install development packages:
   ```bash
   npm install
   ```
2. Run the local development server on port `3000`:
   ```bash
   npm run dev
   ```

### Command Reference

| Script            | Purpose                                                               |
| :---------------- | :-------------------------------------------------------------------- |
| `npm run dev`     | Boots the Vite development server with Hot Module Replacement.        |
| `npm run build`   | Compiles the application and bundles static client assets to `/dist`. |
| `npm run preview` | Locally previews the production build output.                         |
| `npm run lint`    | Runs type audits via `tsc --noEmit`.                                  |
| `npm run clean`   | Deletes build outputs and temporary states.                           |

---

## License

This project is licensed under the [MIT License](LICENSE).
