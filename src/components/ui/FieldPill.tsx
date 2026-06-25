import React from "react";
import { X, Type, Calendar, Mail, FileText, Hash, Layers } from "lucide-react";
import { cn } from "../../lib/utils";

interface FieldPillProps {
  label: string;
  type?: "text" | "number" | "date" | "email" | "relation";
  onRemove?: () => void;
  className?: string;
}

export function FieldPill({
  label,
  type = "text",
  onRemove,
  className,
}: FieldPillProps) {
  return (
    <div
      className={cn(
        "h-[28px] rounded-[8px] bg-dash-primary-soft text-[#0f7464] text-[13px] font-medium px-[10px] flex items-center gap-2",
        className,
      )}
    >
      <span>{label}</span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="hover:opacity-70 transition-opacity"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

export function FieldIcon({
  type,
  className,
}: {
  type: string;
  className?: string;
}) {
  const props = { className: cn("w-4 h-4 text-dash-icon", className) };
  switch (type) {
    case "Count of records":
      return <Layers {...props} />;
    case "Created by":
      return <Type {...props} />;
    case "Creation date":
      return <Calendar {...props} />;
    case "Email":
      return <Type {...props} />;
    case "Modification date":
      return <Calendar {...props} />;
    case "Name":
      return <Type {...props} />;
    case "Public ID":
      return <Type {...props} />;
    case "Rank":
      return <Layers {...props} />;
    default:
      return <FileText {...props} />;
  }
}
