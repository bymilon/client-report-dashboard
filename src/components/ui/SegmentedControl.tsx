import React from "react";
import { cn } from "../../lib/utils";

interface SegmentedControlProps {
  options: string[];
  activeOption: string;
  onChange: (option: string) => void;
  className?: string;
}

export function SegmentedControl({
  options,
  activeOption,
  onChange,
  className,
}: SegmentedControlProps) {
  return (
    <div
      className={cn(
        "flex items-center p-1 bg-[#ececea] rounded-control",
        className,
      )}
    >
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onChange(option)}
          className={cn(
            "flex-1 h-[26px] text-[13px] font-medium transition-all",
            activeOption === option ? "segmented-active" : "segmented-inactive",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
