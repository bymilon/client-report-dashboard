import React from "react";
import {
  Link2,
  Star,
  MoreHorizontal,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";
import { Button, IconButton } from "../ui/Button";

export function PageHeader() {
  return (
    <div className="h-auto min-h-[62px] py-3 flex flex-wrap items-center justify-between px-[18px] gap-3">
      <h1 className="text-[18px] font-semibold text-dash-text">
        Client report
      </h1>
      <div className="flex flex-wrap items-center gap-2">
        <IconButton
          icon={<Link2 className="w-4 h-4" />}
          className="rounded-full w-8 h-8"
        />
        <IconButton
          icon={<Star className="w-4 h-4 text-dash-orange fill-dash-orange" />}
          className="rounded-full w-8 h-8"
        />
        <IconButton
          icon={<MoreHorizontal className="w-4 h-4" />}
          className="rounded-full w-8 h-8"
        />
        <Button className="rounded-full ml-2">
          <HelpCircle className="w-4 h-4 text-dash-icon" />
          User guide
        </Button>
        <Button className="rounded-full text-[#0b6f5f] border-[#d5ece6] bg-[#f2faf8] shadow-none gap-1.5 px-4 font-semibold hover:bg-[#e6f5f1]">
          <CheckCircle2 className="w-4 h-4" />
          Finish
        </Button>
      </div>
    </div>
  );
}
