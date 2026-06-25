import React from "react";
import { ArrowLeft, ArrowRight, Minimize2, Maximize2, X, Menu } from "lucide-react";
import { IconButton } from "../ui/Button";

export function TopBar() {
  return (
    <div className="h-[60px] flex items-center px-[18px] border-b border-transparent">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          <IconButton
            icon={<Menu className="w-4 h-4" />}
            className="lg:hidden w-8 h-8 rounded-full mr-2"
          />
          <IconButton
            icon={<ArrowLeft className="w-4 h-4" />}
            className="w-8 h-8 rounded-full"
          />
          <IconButton
            icon={<ArrowRight className="w-4 h-4 text-dash-icon/40" />}
            className="w-8 h-8 rounded-full border-transparent shadow-none bg-transparent"
          />
        </div>
        <div className="hidden sm:flex ml-4 items-center text-[14px]">
          <span className="text-dash-text-muted">Home</span>
          <span className="mx-2 text-dash-icon">/</span>
          <span className="text-dash-text font-medium">Client report</span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-[6px]">
        <IconButton
          icon={<Minimize2 className="w-[14px] h-[14px]" />}
          className="w-[28px] h-[28px] rounded-full shadow-none bg-transparent border-transparent hover:bg-black/5"
        />
        <IconButton
          icon={<Maximize2 className="w-[14px] h-[14px]" />}
          className="w-[28px] h-[28px] rounded-full shadow-none bg-transparent border-transparent hover:bg-black/5"
        />
        <IconButton
          icon={<X className="w-[14px] h-[14px]" />}
          className="w-[28px] h-[28px] rounded-full shadow-none bg-transparent border-transparent hover:bg-black/5"
        />
      </div>
    </div>
  );
}
