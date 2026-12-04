import React from "react";
import { cn } from "@/lib/utils";

interface PillButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "white" | "outline" | "ghost" | "circle";
  size?: "sm" | "md" | "lg";
}

export function PillButton({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: PillButtonProps) {
  const sizeClasses =
    variant === "circle"
      ? "w-10 h-10 p-0 rounded-full"
      : {
        sm: "px-3.5 py-1.5 text-label-sm rounded",
        md: "px-4 py-2 text-label-lg rounded",
        lg: "px-5 py-2.5 text-label-lg rounded",
      }[size];

  const variantClasses = {
    primary:
      "bg-light-primary hover:bg-light-primary-container active:scale-[0.98] text-light-on-primary font-label",
    white:
      "bg-light-surface-container-lowest hover:bg-light-surface-container-low active:scale-[0.98] text-light-on-surface font-label border border-light-outline-variant",
    outline:
      "bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface font-label border border-light-outline-variant hover:border-light-primary",
    ghost:
      "bg-transparent hover:bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface font-label",
    circle:
      "bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary border border-light-outline-variant hover:border-light-primary shadow-xs",
  }[variant];

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-all duration-state-change cursor-pointer disabled:opacity-50 disabled:pointer-events-none select-none",
        sizeClasses,
        variantClasses,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
