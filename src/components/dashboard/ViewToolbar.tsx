import React from "react";
import {
  Database,
  LayoutTemplate,
  Plus,
  Settings2,
  BarChart2,
  LineChart,
} from "lucide-react";
import { Button, IconButton } from "../ui/Button";
import { SegmentedControl } from "../ui/SegmentedControl";

export function ViewToolbar() {
  return (
    <div className="h-auto min-h-[70px] py-3 flex flex-wrap items-center justify-between px-[18px] gap-3 border-b border-dash-border">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <Button className="font-semibold text-dash-text bg-white px-3 gap-2 rounded-full">
            <Database className="w-4 h-4 text-dash-primary" />
            Client database
          </Button>
          <IconButton icon={<LayoutTemplate className="w-4 h-4" />} />
        </div>

        <div className="hidden sm:block w-[1px] h-6 bg-dash-border mx-2"></div>

        <div className="flex items-center gap-2">
          <Button className="bg-white text-dash-text border-dash-border rounded-full">
            <Settings2 className="w-4 h-4 text-dash-icon" />
            Chart view
          </Button>
          <Button className="bg-transparent border-dash-border hover:bg-black/5 text-dash-text-muted rounded-full">
            <LineChart className="w-4 h-4 text-dash-icon" />
            New metric view
          </Button>
          <Button className="bg-transparent border-transparent shadow-none hover:bg-black/5 text-dash-text-muted ml-2 rounded-full">
            <Plus className="w-4 h-4" />
            Add view
          </Button>
        </div>
      </div>

      <div>
        <SegmentedControl
          options={["Chart data", "Filters"]}
          activeOption="Chart data"
          onChange={() => {}}
          className="w-[180px]"
        />
      </div>
    </div>
  );
}
