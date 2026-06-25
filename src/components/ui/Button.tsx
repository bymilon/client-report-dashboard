import React from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary";
}

export function Button({
  variant = "default",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "btn-base",
        variant === "primary" && "btn-primary",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  className?: string;
}

export function IconButton({ icon, className, ...props }: IconButtonProps) {
  return (
    <button className={cn("btn-ghost-icon", className)} {...props}>
      {icon}
    </button>
  );
}
