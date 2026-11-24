import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "glass" | "elevated" | "inner" | "obsidian";
  interactive?: boolean;
  hatch?: boolean;
}

export function GlassCard({
  className,
  variant = "glass",
  interactive = false,
  hatch = false,
  children,
  ...props
}: GlassCardProps) {
  const variantClasses = {
    glass:
      "bg-[#0F1B31]/55 backdrop-blur-xl border border-white/[0.11] shadow-[0_20px_50px_rgba(0,0,0,0.45)]",
    elevated:
      "bg-[#0F1B31] border border-white/[0.11] shadow-[0_24px_60px_rgba(0,0,0,0.5)]",
    inner: "bg-[#09182D] border border-white/[0.08]",
    obsidian:
      "bg-[#020202]/90 backdrop-blur-xl border border-white/[0.11] shadow-[0_20px_50px_rgba(0,0,0,0.65)]",
  }[variant];

  return (
    <div
      className={cn(
        "rounded-3xl relative overflow-hidden",
        variantClasses,
        interactive &&
          "transition-all duration-200 hover:border-[#0086FF]/45 hover:shadow-[0_14px_40px_rgba(0,134,255,0.14)]",
        hatch && "bg-hatch-subtle",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
