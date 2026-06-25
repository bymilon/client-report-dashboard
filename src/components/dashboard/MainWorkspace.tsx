import React from "react";
import { TopBar } from "../layout/TopBar";
import { PageHeader } from "./PageHeader";
import { ViewToolbar } from "./ViewToolbar";
import { DataFieldsPanel } from "./DataFieldsPanel";
import { ChartCanvas } from "./ChartCanvas";
import { ChartInspector } from "./ChartInspector";

export function MainWorkspace() {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-dash-panel">
      <TopBar />
      <PageHeader />
      <ViewToolbar />
      <div className="flex-1 flex overflow-hidden">
        <DataFieldsPanel />
        <ChartCanvas />
        <ChartInspector />
      </div>
    </div>
  );
}
