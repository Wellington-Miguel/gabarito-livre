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
      ? "w-11 h-11 p-0"
      : {
          sm: "px-4 py-2 text-xs",
          md: "px-5 py-2.5 text-sm",
          lg: "px-7 py-3.5 text-[15px]",
        }[size];

  const variantClasses = {
    primary:
      "bg-[#0086FF] hover:bg-[#1A94FF] active:scale-[0.99] text-white font-medium shadow-[0_8px_28px_rgba(0,134,255,0.38)] border border-[#3BA1FF]/30",
    white:
      "bg-[#FFFFFF] hover:bg-white/90 active:scale-[0.99] text-[#020202] font-medium shadow-[0_6px_20px_rgba(255,255,255,0.16)]",
    outline:
      "bg-white/[0.03] hover:bg-white/[0.08] text-white font-normal border border-white/[0.16] hover:border-[#0086FF]/50 backdrop-blur-md",
    ghost:
      "bg-transparent hover:bg-white/[0.06] text-[#94A3B8] hover:text-white font-normal",
    circle:
      "bg-white/[0.05] hover:bg-[#0086FF]/20 text-white/85 hover:text-white backdrop-blur-md border border-white/[0.15] hover:border-[#0086FF]/55 shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
  }[variant];

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none select-none",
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
