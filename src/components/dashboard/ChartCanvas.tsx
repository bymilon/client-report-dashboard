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

export function ChartCanvas() {
  const maxValue = 50;

  return (
    <div className="flex-1 flex flex-col h-full bg-dash-bg">
      {/* Chart Toolbar */}
      <div className="h-[68px] flex items-center justify-between px-6 border-b border-dash-border">
        <button className="h-[34px] px-3 bg-white border border-dash-border rounded-control shadow-sm flex items-center gap-2 text-[14px] text-dash-text-muted hover:bg-gray-50">
          Rank
          <ChevronDown className="w-4 h-4 text-dash-icon" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 h-[34px] px-2 bg-white border border-dash-border rounded-control shadow-sm">
            <span className="text-[13px] text-dash-text-muted pl-1">
              Y Axis:
            </span>
            <FieldPill label="SUM(Rank)" onRemove={() => {}} />
            <button className="w-5 h-5 flex items-center justify-center text-dash-icon hover:bg-black/5 rounded-sm">
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 h-[34px] px-2 bg-white border border-dash-border rounded-control shadow-sm">
            <span className="text-[13px] text-dash-text-muted pl-1">
              X Axis:
            </span>
            <FieldPill label="Name" onRemove={() => {}} />
            <button className="w-5 h-5 flex items-center justify-center text-dash-icon hover:bg-black/5 rounded-sm">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Chart Plot Area */}
      <div className="flex-1 p-8 flex items-center justify-center overflow-auto">
        <div className="w-full max-w-[660px] h-[600px] flex ml-[50px] relative">
          {/* Y Axis Labels */}
          <div className="absolute left-[-50px] top-0 bottom-[140px] w-[40px] flex flex-col justify-between text-right text-[13px] text-[#5f5f5c]">
            <span>50.000</span>
            <span>45.000</span>
            <span>40.000</span>
            <span>35.000</span>
            <span>30.000</span>
            <span>25.000</span>
            <span>20.000</span>
            <span>15.000</span>
            <span>10.000</span>
            <span>5.000</span>
            <span>0</span>
          </div>

          {/* Grid & Bars */}
          <div className="flex-1 border-l border-b border-dashed border-[#dfdfdc] relative flex justify-around px-4">
            {/* Horizontal Grid Lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className="w-full border-t border-dashed border-[#e2e2df]"
                ></div>
              ))}
              <div className="w-full border-t border-transparent"></div>
            </div>

            {/* Bars */}
            {chartData.map((item, index) => {
              const heightPercent = (item.value / maxValue) * 100;
              return (
                <div
                  key={index}
                  className="relative w-[36px] h-full flex flex-col justify-end z-10 group"
                >
                  {/* Orange Marker */}
                  <div className="absolute -top-[20px] left-1/2 -translate-x-1/2 w-[10px] h-[10px] rounded-full bg-dash-orange"></div>

                  {/* Bar */}
                  <div
                    className="w-full rounded-t-[9px] rounded-b-[4px]"
                    style={{
                      height: `${heightPercent}%`,
                      background:
                        "linear-gradient(180deg, #2fa189 0%, #228773 100%)",
                      boxShadow:
                        "inset 0 1px 2px rgba(255,255,255,0.28), 0 1px 2px rgba(0,0,0,0.08)",
                    }}
                  ></div>

                  {/* X Axis Label */}
                  <div className="absolute -bottom-[20px] left-1/2 origin-top-left -rotate-90 text-[14px] text-[#595955] whitespace-nowrap pt-2">
                    {item.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
