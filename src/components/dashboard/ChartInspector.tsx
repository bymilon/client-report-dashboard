import React from "react";
import {
  Plus,
  BarChart,
  PieChart,
  LineChart,
  ScatterChart,
  BarChartHorizontal,
  Activity,
} from "lucide-react";

export function ChartInspector() {
  return (
    <div className="hidden xl:block w-[280px] h-full p-5 border-l border-dash-border overflow-y-auto">
      <div className="mb-6">
        <div className="text-[14px] font-semibold text-dash-text mb-3">
          Chart type
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button className="h-[46px] rounded-control border border-dash-border bg-white shadow-sm flex items-center justify-center">
            <BarChart className="w-5 h-5 text-dash-primary" />
          </button>
          <button className="h-[46px] rounded-control bg-dash-bg border border-transparent hover:border-dash-border flex items-center justify-center">
            <PieChart className="w-5 h-5 text-dash-icon/60" />
          </button>
          <button className="h-[46px] rounded-control bg-dash-bg border border-transparent hover:border-dash-border flex items-center justify-center">
            <LineChart className="w-5 h-5 text-dash-icon/60" />
          </button>
          <button className="h-[46px] rounded-control bg-dash-bg border border-transparent hover:border-dash-border flex items-center justify-center">
            <ScatterChart className="w-5 h-5 text-dash-icon/60" />
          </button>
          <button className="h-[46px] rounded-control bg-dash-bg border border-transparent hover:border-dash-border flex items-center justify-center">
            <BarChartHorizontal className="w-5 h-5 text-dash-icon/60" />
          </button>
          <button className="h-[46px] rounded-control bg-dash-bg border border-transparent hover:border-dash-border flex items-center justify-center">
            <Activity className="w-5 h-5 text-dash-icon/60" />
          </button>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <InspectorField title="Color" />
        <InspectorField title="Size" />
        <InspectorField title="Label" />
      </div>

      <div>
        <div className="text-[14px] font-semibold text-dash-text mb-3">
          Trendline
        </div>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="w-[18px] h-[18px] rounded-[4px] border border-dash-border bg-white shadow-sm flex items-center justify-center"></div>
            <span className="text-[14px] text-dash-text-muted">
              Exponential
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <div className="w-[18px] h-[18px] rounded-[4px] border border-dash-border bg-white shadow-sm flex items-center justify-center"></div>
            <span className="text-[14px] text-dash-text-muted">Linear</span>
          </label>
        </div>
      </div>
    </div>
  );
}

function InspectorField({ title }: { title: string }) {
  return (
    <div>
      <div className="text-[14px] font-semibold text-dash-text mb-2">
        {title}
      </div>
      <div className="h-[34px] rounded-control bg-white border border-dash-border flex items-center justify-between px-3 shadow-sm cursor-text hover:border-[#c5c5c3] transition-colors">
        <span className="text-[13px] text-dash-text-subtle">
          Drop field to encode
        </span>
        <Plus className="w-4 h-4 text-dash-icon" />
      </div>
    </div>
  );
}
