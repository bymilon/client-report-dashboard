import React, { useState } from "react";
import {
  Home,
  Search,
  Sparkles,
  Inbox,
  HelpCircle,
  Settings,
  Plus,
  ChevronDown,
  ChevronRight,
  Layers,
} from "lucide-react";
import { SegmentedControl } from "../ui/SegmentedControl";

const primaryNav = [
  { icon: Home, label: "Home" },
  { icon: Search, label: "Search" },
  { icon: Sparkles, label: "AI agents" },
  { icon: Inbox, label: "Inbox" },
];

const databases = [
  { name: "Users", color: "bg-dash-purple", children: ["Fields", "Relations"] },
  { name: "Team", color: "bg-dash-blue" },
  {
    name: "Clients",
    color: "bg-dash-primary",
    children: [
      "Fields",
      "Relations",
      "Rules",
      "Buttons",
      "Access",
      "Access template",
    ],
  },
  { name: "Project", color: "bg-dash-lime" },
  { name: "Deliverable", color: "bg-dash-orange" },
  { name: "Design phase", color: "bg-dash-red" },
  { name: "Task", color: "bg-dash-pink" },
  { name: "Report", color: "bg-dash-purple" },
];

export function Sidebar() {
  const [activeTab, setActiveTab] = useState("Workspace");
  const [expandedDb, setExpandedDb] = useState<string | null>("Clients");

  return (
    <div className="w-[283px] flex-shrink-0 bg-dash-sidebar border-r border-dash-border flex flex-col h-screen overflow-hidden">
      <div className="px-4 py-4 flex items-center gap-3 border-b border-transparent">
        <div className="w-8 h-8 rounded-md bg-white border border-dash-border shadow-sm flex items-center justify-center overflow-hidden">
          <div className="w-5 h-5 bg-dash-primary rounded-sm opacity-20"></div>
        </div>
        <span className="font-semibold text-[15px]">White Duck</span>
        <div className="ml-auto w-5 h-5 rounded border border-dash-border flex items-center justify-center bg-white shadow-sm text-dash-text-muted">
          <ChevronDown className="w-3 h-3" />
        </div>
      </div>

      <nav className="flex flex-col mt-2">
        {primaryNav.map((item) => (
          <button
            key={item.label}
            className="h-[34px] px-6 flex items-center gap-[10px] text-[15px] text-[#666663] hover:bg-black/5"
          >
            <item.icon className="w-4 h-4 text-dash-icon" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-4 my-[18px]">
        <SegmentedControl
          options={["Workspace", "Personal"]}
          activeOption={activeTab}
          onChange={setActiveTab}
        />
      </div>

      <div className="flex-1 overflow-y-auto">
        {databases.map((db) => (
          <div key={db.name}>
            <button
              onClick={() =>
                setExpandedDb(expandedDb === db.name ? null : db.name)
              }
              className="w-full h-[36px] px-6 flex items-center gap-3 text-[15px] text-[#5f5f5c] hover:bg-black/5"
            >
              <div className="w-4 h-4 rounded-full flex items-center justify-center bg-white shadow-sm border border-black/5">
                <div className={`w-3 h-3 rounded-full ${db.color}`}></div>
              </div>
              <span className="flex-1 text-left">{db.name}</span>
            </button>
            {db.children && expandedDb === db.name && (
              <div className="flex flex-col py-1">
                {db.children.map((child) => (
                  <button
                    key={child}
                    className="h-[34px] pl-[54px] pr-6 flex items-center text-[14px] text-[#6f6f6b] hover:bg-black/5 text-left"
                  >
                    {child}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        <button className="h-[36px] px-6 flex items-center gap-[10px] text-[14px] text-dash-text-muted hover:bg-black/5 mt-2">
          <Plus className="w-4 h-4" />
          Add database
        </button>
      </div>

      <div className="mt-auto py-4 flex flex-col border-t border-transparent">
        <button className="h-[34px] px-6 flex items-center gap-[10px] text-[15px] text-[#666663] hover:bg-black/5">
          <HelpCircle className="w-4 h-4 text-dash-icon" />
          Help and support
        </button>
        <button className="h-[34px] px-6 flex items-center gap-[10px] text-[15px] text-[#666663] hover:bg-black/5">
          <Settings className="w-4 h-4 text-dash-icon" />
          Settings
        </button>
      </div>
    </div>
  );
}
