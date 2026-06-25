import React from "react";
import { ChevronDown, Plus } from "lucide-react";
import { FieldPill } from "../ui/FieldPill";

const chartData = [
  { name: "Client project", value: 39.8 },
  { name: "Cloud vault inc", value: 27.6 },
  { name: "Insight analytics", value: 42.1 },
  { name: "Finance flow", value: 30.4 },
  { name: "Design phase", value: 34.2 },
  { name: "Streamhub media", value: 39.0 },
  { name: "Techflow solution", value: 44.5 },
];

const yLabels = ["50.000", "40.000", "30.000", "20.000", "10.000", "0"];

export function ChartCanvas() {
  const maxValue = 50;

  return (
    <div className="flex-1 flex flex-col h-full bg-dash-bg min-w-0">
      {/* Chart Toolbar */}
      <div className="h-auto min-h-[68px] py-3 flex flex-wrap items-center justify-between px-6 gap-3 border-b border-dash-border">
        <button className="h-[34px] px-3 bg-white border border-dash-border rounded-control shadow-sm flex items-center gap-2 text-[14px] text-dash-text-muted hover:bg-gray-50 cursor-pointer transition-colors">
          Rank
          <ChevronDown className="w-4 h-4 text-dash-icon" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 h-[34px] px-2 bg-white border border-dash-border rounded-control shadow-sm">
            <span className="text-[13px] text-dash-text-muted pl-1">
              Y Axis:
            </span>
            <FieldPill label="SUM(Rank)" onRemove={() => {}} />
            <button className="w-5 h-5 flex items-center justify-center text-dash-icon hover:bg-black/5 rounded-sm cursor-pointer transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 h-[34px] px-2 bg-white border border-dash-border rounded-control shadow-sm">
            <span className="text-[13px] text-dash-text-muted pl-1">
              X Axis:
            </span>
            <FieldPill label="Name" onRemove={() => {}} />
            <button className="w-5 h-5 flex items-center justify-center text-dash-icon hover:bg-black/5 rounded-sm cursor-pointer transition-colors">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Chart Plot Area */}
      <div className="flex-1 p-6 md:p-10 overflow-x-auto overflow-y-hidden flex flex-col">
        <div className="w-full min-w-[700px] h-full min-h-[360px] mx-auto flex relative pb-[90px]">
          {/* Y Axis Labels */}
          <div className="w-[60px] flex-shrink-0 relative">
            {yLabels.map((lbl, i) => (
              <span
                key={i}
                className="absolute right-4 text-[12px] text-dash-text-muted leading-none transform -translate-y-1/2"
                style={{ top: `${(i / (yLabels.length - 1)) * 100}%` }}
              >
                {lbl}
              </span>
            ))}
          </div>

          {/* Grid & Bars */}
          <div className="flex-1 relative border-l border-b border-[#e1e1df]">
            {/* Grid Lines */}
            <div className="absolute inset-0 pointer-events-none z-0">
              {yLabels.map((_, i) => (
                <div
                  key={i}
                  className="absolute w-full border-t border-dashed border-[#e1e1df]"
                  style={{ top: `${(i / (yLabels.length - 1)) * 100}%` }}
                ></div>
              ))}
            </div>

            {/* Bars Container */}
            <div className="absolute inset-0 flex justify-around px-4 sm:px-8 items-end z-10">
              {chartData.map((item, index) => {
                const heightPercent = (item.value / maxValue) * 100;
                return (
                  <div
                    key={index}
                    className="relative w-[40px] sm:w-[48px] flex flex-col justify-end group h-full cursor-pointer"
                  >
                    <div
                      className="w-full relative flex flex-col items-center justify-end transition-all duration-500 ease-out"
                      style={{ height: `${heightPercent}%` }}
                    >
                      {/* Value and Marker */}
                      <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 flex flex-col items-center z-20">
                        {/* Tooltip */}
                        <div className="absolute bottom-[26px] left-1/2 -translate-x-1/2 bg-white text-dash-text border border-[#e1e1df] px-3 py-2 rounded-[8px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap flex flex-col items-center translate-y-1 group-hover:translate-y-0">
                          <span className="text-[#666663] text-[11px] font-medium mb-0.5">
                            {item.name}
                          </span>
                          <span className="text-[13px] font-semibold text-[#111110]">
                            {item.value}
                          </span>
                          {/* Tooltip Tail */}
                          <div className="absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border-b border-r border-[#e1e1df] rotate-45"></div>
                        </div>

                        {/* Static Value */}
                        <span className="text-[12px] font-medium text-dash-text mb-1.5 opacity-0 lg:opacity-100 group-hover:opacity-0 transition-opacity">
                          {item.value}
                        </span>
                        <div className="w-[8px] h-[8px] rounded-full bg-[#f48b55] shadow-[0_1px_2px_rgba(244,139,85,0.4)]"></div>
                      </div>

                      {/* Bar */}
                      <div
                        className="w-full flex-1 rounded-t-[10px] rounded-b-[2px] border border-[#23806e]/40 relative overflow-hidden"
                        style={{
                          background:
                            "linear-gradient(180deg, #339a82 0%, #2b8a75 100%)",
                          boxShadow:
                            "inset 0 1px 1px rgba(255,255,255,0.3), 0 4px 10px rgba(35,128,110,0.15)",
                        }}
                      >
                        {/* Subtle highlight inside the bar */}
                        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none"></div>
                      </div>
                    </div>

                    {/* X Axis Label */}
                    <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 w-[70px] sm:w-[90px]">
                      <div className="flex items-center justify-center w-[22px] h-[22px] rounded-[6px] bg-white shadow-sm border border-[#e1e1df] text-[10px] font-bold text-dash-text-muted leading-none">
                        Ab
                      </div>
                      <div className="text-[11px] sm:text-[12px] text-dash-text-muted text-center leading-[1.3] break-words whitespace-normal w-full px-1">
                        {item.name}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
