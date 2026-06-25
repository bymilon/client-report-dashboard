# DESIGN.md — Client Report Dashboard Recreation

## Mission
Recreate the attached dashboard screenshot with photographic similarity.
Do not improvise. Do not redesign. Do not add visual noise.
Build a reusable, modular dashboard UI system using Tailwind CSS + shadcn/ui-compatible primitives.

## Non-negotiable visual target
A calm, enterprise SaaS database/report builder UI:
- light neutral background
- soft gray borders
- pill buttons
- low-contrast sidebar
- teal-green primary action color
- white elevated cards
- subtle shadows
- rounded controls
- dense but breathable layout
- exact dashboard/editor feel

## Screenshot canvas
```json
{
  "canvas": {
    "width": 1563,
    "height": 1111,
    "background": "#f6f6f5",
    "layout": "fixed desktop dashboard",
    "density": "compact enterprise SaaS",
    "style": "soft neumorphic-lite, shadcn-compatible, Airtable/Notion-like database editor"
  }
}
```

## Layout JSON
```json
{
  "appShell": {
    "display": "grid",
    "columns": [
      { "name": "leftSidebar", "width": 283 },
      { "name": "mainWorkspace", "width": 1280 }
    ],
    "height": 1111,
    "background": "#f7f7f6"
  },
  "leftSidebar": {
    "width": 283,
    "background": "#f3f3f2",
    "borderRight": "1px solid #dededc",
    "sections": [
      "workspaceHeader",
      "primaryNav",
      "workspaceTabs",
      "databaseTree",
      "bottomUtilityNav"
    ]
  },
  "mainWorkspace": {
    "display": "grid",
    "columns": [
      { "name": "dataFieldsPanel", "width": 285 },
      { "name": "chartCanvas", "width": 715 },
      { "name": "chartInspector", "width": 280 }
    ],
    "rows": [
      { "name": "topNavigation", "height": 60 },
      { "name": "pageHeader", "height": 62 },
      { "name": "viewToolbar", "height": 70 },
      { "name": "chartToolbar", "height": 68 },
      { "name": "contentArea", "height": 851 }
    ]
  }
}
```

## Design Tokens
```json
{
  "colors": {
    "background": "#f6f6f5",
    "sidebar": "#f1f1f0",
    "panel": "#f7f7f6",
    "surface": "#ffffff",
    "surfaceSoft": "#f8f8f7",
    "surfaceMuted": "#eeeeed",
    "border": "#dededc",
    "borderSoft": "#e7e7e5",
    "text": "#181818",
    "textMuted": "#6c6c69",
    "textSubtle": "#9b9b98",
    "icon": "#9a9a96",
    "primary": "#24927d",
    "primaryDark": "#1f7f6d",
    "primaryLight": "#d7f2eb",
    "primaryText": "#0b6f5f",
    "accentOrange": "#f1a04d",
    "purple": "#8c5fe8",
    "blue": "#4d9fec",
    "lime": "#c7c93a",
    "red": "#ee6259",
    "pink": "#ed5ca6"
  },
  "typography": {
    "fontFamily": "Inter, Geist, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
    "bodySize": "15px",
    "smallSize": "13px",
    "tinySize": "12px",
    "titleSize": "18px",
    "weightRegular": 400,
    "weightMedium": 500,
    "weightSemibold": 600
  },
  "radius": {
    "xs": "6px",
    "sm": "8px",
    "md": "10px",
    "lg": "12px",
    "xl": "14px",
    "pill": "999px"
  },
  "shadow": {
    "button": "0 1px 2px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.7)",
    "card": "0 1px 2px rgba(0,0,0,0.05)",
    "primary": "0 2px 6px rgba(18,113,95,0.28), inset 0 1px 0 rgba(255,255,255,0.22)"
  },
  "stroke": {
    "default": "1px solid #dededc",
    "soft": "1px solid #e7e7e5",
    "dashed": "1px dashed #dfdfdc"
  },
  "spacing": {
    "pagePadding": "18px",
    "panelPadding": "18px",
    "controlHeight": "34px",
    "buttonHeight": "34px",
    "inputHeight": "34px",
    "sidebarItemHeight": "34px"
  }
}
```

## Component Rules

### Button
```json
{
  "Button": {
    "base": {
      "height": 34,
      "borderRadius": 10,
      "fontSize": 14,
      "fontWeight": 500,
      "padding": "0 14px",
      "border": "1px solid #dededc",
      "background": "#ffffff",
      "color": "#666663",
      "boxShadow": "0 1px 2px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)"
    },
    "primary": {
      "background": "linear-gradient(180deg, #2e9f88 0%, #238875 100%)",
      "color": "#ffffff",
      "border": "1px solid #1f7f6d",
      "boxShadow": "0 2px 6px rgba(18,113,95,0.28), inset 0 1px 0 rgba(255,255,255,0.22)"
    },
    "ghostIcon": {
      "width": 34,
      "height": 34,
      "borderRadius": 10,
      "background": "#ffffff",
      "border": "1px solid #dededc"
    },
    "segmentedActive": {
      "background": "#ffffff",
      "border": "1px solid #e1e1df",
      "boxShadow": "0 1px 2px rgba(0,0,0,0.05)"
    },
    "segmentedInactive": {
      "background": "#ececea",
      "border": "none",
      "color": "#777774"
    }
  }
}
```

### Sidebar
```json
{
  "Sidebar": {
    "background": "#f1f1f0",
    "borderRight": "1px solid #dededc",
    "item": {
      "height": 34,
      "padding": "0 24px",
      "gap": 10,
      "fontSize": 15,
      "color": "#666663",
      "iconSize": 16
    },
    "databaseItem": {
      "height": 36,
      "padding": "0 24px",
      "fontSize": 15,
      "color": "#5f5f5c"
    },
    "nestedItem": {
      "paddingLeft": 54,
      "height": 34,
      "color": "#6f6f6b"
    },
    "workspaceToggle": {
      "margin": "18px 16px",
      "height": 34,
      "background": "#e9e9e7",
      "borderRadius": 10,
      "active": {
        "background": "#ffffff",
        "boxShadow": "0 1px 2px rgba(0,0,0,0.05)"
      }
    }
  }
}
```

### Pills and Tags
```json
{
  "FieldPill": {
    "height": 28,
    "borderRadius": 8,
    "background": "#d9f3ec",
    "color": "#0f7464",
    "fontSize": 13,
    "fontWeight": 500,
    "padding": "0 10px",
    "closeIcon": true
  },
  "AxisControl": {
    "height": 34,
    "border": "1px solid #dededc",
    "borderRadius": 10,
    "background": "#ffffff",
    "boxShadow": "0 1px 2px rgba(0,0,0,0.04)"
  }
}
```

### Chart
```json
{
  "Chart": {
    "canvas": {
      "x": 662,
      "y": 281,
      "width": 600,
      "height": 600,
      "background": "#f8f8f7"
    },
    "plotArea": {
      "border": "1px dashed #dfdfdc",
      "gridLine": "1px dashed #e2e2df",
      "gridColumns": 7,
      "gridRows": 8
    },
    "bars": {
      "width": 36,
      "borderRadius": 9,
      "fill": "linear-gradient(180deg, #2fa189 0%, #228773 100%)",
      "shadow": "inset 0 1px 2px rgba(255,255,255,0.28), 0 1px 2px rgba(0,0,0,0.08)"
    },
    "orangeMarkers": {
      "diameter": 10,
      "fill": "#f1a04d",
      "position": "top aligned above each bar"
    },
    "xLabels": {
      "rotation": -90,
      "fontSize": 14,
      "color": "#595955"
    },
    "yLabels": {
      "fontSize": 16,
      "color": "#5f5f5c"
    }
  }
}
```

## Exact Content Structure
```json
{
  "page": {
    "breadcrumb": "Home / Client report",
    "title": "Client report",
    "databaseName": "Client database",
    "views": ["Chart view", "New metric view"],
    "toolbarActions": ["Add view"],
    "topRightActions": ["link", "favorite", "more", "User guide", "Finish"]
  },
  "sidebar": {
    "primaryNav": ["Home", "Search", "AI agents", "Inbox"],
    "tabs": ["Workspace", "Personal"],
    "databases": [
      {
        "name": "Users",
        "color": "purple",
        "children": ["Fields", "Relations"]
      },
      {
        "name": "Team",
        "color": "blue"
      },
      {
        "name": "Clients",
        "color": "green",
        "children": ["Fields", "Relations", "Rules", "Buttons", "Access", "Access template"]
      },
      { "name": "Project", "color": "lime" },
      { "name": "Deliverable", "color": "orange" },
      { "name": "Design phase", "color": "red" },
      { "name": "Task", "color": "pink" },
      { "name": "Report", "color": "purple" }
    ],
    "bottom": ["Help and support", "Settings"]
  },
  "fieldsPanel": {
    "sourceData": {
      "toggle": true,
      "label": "Allow all users to view data"
    },
    "dataFields": [
      "Count of records",
      "Created by",
      "Creation date",
      "Email",
      "Modification date",
      "Name",
      "Public ID",
      "Rank"
    ],
    "primaryAction": "Add fields"
  },
  "chartConfig": {
    "measure": "Rank",
    "yAxis": "SUM(Rank)",
    "xAxis": "Name",
    "chartType": "bar",
    "encodings": {
      "color": null,
      "size": null,
      "label": null
    },
    "trendline": {
      "exponential": false,
      "linear": false
    }
  },
  "chartData": [
    { "name": "Client project", "rank": 39.8 },
    { "name": "Cloud vault inc", "rank": 27.6 },
    { "name": "Insight analytics", "rank": 42.1 },
    { "name": "Finance flow", "rank": 30.4 },
    { "name": "Design phase", "rank": 34.2 },
    { "name": "Streamhub media", "rank": 39.0 },
    { "name": "Techflow solution", "rank": 44.5 }
  ]
}
```

## Build Rules for AI Coding Agents
Build from design tokens first.

Create reusable primitives:
AppShell
Sidebar
SidebarItem
DatabaseTreeItem
TopBar
IconButton
PillButton
SegmentedControl
FieldPill
InspectorPanel
ChartTypeButton
ChartCanvas
BarChart

Use shadcn/ui primitives only where useful:
Button
Toggle
Tabs
Tooltip
Separator
DropdownMenu
ScrollArea

Do not use generic default shadcn styling without overriding tokens.
Do not introduce blue SaaS gradients.
Do not increase contrast beyond screenshot.
Do not make buttons flat; every control needs subtle border + shadow.
Do not make panels pure white everywhere; use soft off-white backgrounds.
Icons must be Lucide-style, 14–16px, muted gray.
Chart must look hand-positioned and editorial, not like a default chart library.
No heavy animation.
No glassmorphism.
No dark mode.
No random colors.
Match screenshot density before adding responsiveness.

## Tailwind Token Mapping
```json
{
  "tailwind": {
    "colors": {
      "bg": "#f6f6f5",
      "sidebar": "#f1f1f0",
      "panel": "#f7f7f6",
      "surface": "#ffffff",
      "muted": "#eeeeed",
      "border": "#dededc",
      "text": "#181818",
      "text-muted": "#6c6c69",
      "primary": "#24927d",
      "primary-dark": "#1f7f6d",
      "primary-soft": "#d7f2eb",
      "orange": "#f1a04d"
    },
    "borderRadius": {
      "control": "10px",
      "panel": "12px",
      "pill": "999px"
    },
    "boxShadow": {
      "control": "0 1px 2px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)",
      "primary": "0 2px 6px rgba(18,113,95,0.28), inset 0 1px 0 rgba(255,255,255,0.22)"
    }
  }
}
```

## Acceptance Criteria
Screenshot comparison should feel 95% similar at first glance.
Left sidebar width must match.
Top bars must match height and density.
Buttons must have pill radius, gray border, white fill, subtle inner highlight.
Green Add fields button must use gradient and shadow.
Chart bars must be rounded, teal, softly shaded.
Inspector chart-type buttons must be square rounded cards.
All labels, spacing, and hierarchy must match the screenshot.
No bloat components.
No unrelated dashboard features.
No placeholder lorem ipsum.
