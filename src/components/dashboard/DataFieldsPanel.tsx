import React from "react";
import { Plus } from "lucide-react";
import { Button } from "../ui/Button";
import { FieldIcon } from "../ui/FieldPill";

const dataFields = [
  "Count of records",
  "Created by",
  "Creation date",
  "Email",
  "Modification date",
  "Name",
  "Public ID",
  "Rank",
];

export function DataFieldsPanel() {
  return (
    <div className="hidden md:flex w-[285px] flex-col h-full border-r border-dash-border">
      <div className="p-5 flex-1 overflow-y-auto">
        <div className="mb-8">
          <div className="text-[12px] font-medium text-[#b5b5b2] uppercase tracking-wider mb-3">
            Source data
          </div>
          <div className="flex items-center gap-3">
            <div className="w-[36px] h-[20px] bg-dash-primary rounded-full relative shadow-inner cursor-pointer">
              <div className="w-4 h-4 bg-white rounded-full absolute right-[2px] top-[2px] shadow-sm"></div>
            </div>
            <span className="text-[14px] text-dash-text-muted">
              Allow all users to view data
            </span>
          </div>
        </div>

        <div>
          <div className="text-[12px] font-medium text-[#b5b5b2] uppercase tracking-wider mb-3">
            Data fields
          </div>
          <div className="flex flex-col gap-1">
            {dataFields.map((field) => (
              <div
                key={field}
                className="flex items-center gap-3 py-2 px-2 rounded-md hover:bg-black/5 cursor-grab"
              >
                <FieldIcon type={field} />
                <span className="text-[14px] text-[#5f5f5c]">{field}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 mt-auto">
        <Button variant="primary" className="w-full gap-[8px]">
          <Plus className="w-[16px] h-[16px] stroke-[1.5]" />
          <span className="leading-none mt-[1px]">Add fields</span>
        </Button>
      </div>
    </div>
  );
}
