import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "glass" | "elevated" | "inner" | "obsidian" | "frosted" | "light";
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
      "bg-white/[0.04] backdrop-blur-2xl border border-white/[0.11] shadow-[0_20px_50px_rgba(0,0,0,0.42)]",
    frosted:
      "bg-gradient-to-br from-white/[0.09] via-white/[0.04] to-[#0086FF]/[0.06] backdrop-blur-2xl border border-white/[0.14] shadow-[0_18px_44px_rgba(0,0,0,0.38)]",
    light:
      "bg-white text-[#09182D] border border-white shadow-[0_18px_44px_rgba(0,134,255,0.16)]",
    elevated:
      "bg-[#0F1B31] border border-white/[0.11] shadow-[0_24px_60px_rgba(0,0,0,0.5)]",
    inner: "bg-white/[0.03] backdrop-blur-lg border border-white/[0.09]",
    obsidian:
      "bg-[#020202]/90 backdrop-blur-xl border border-white/[0.11] shadow-[0_20px_50px_rgba(0,0,0,0.65)]",
  }[variant];

  return (
    <div
      className={cn(
        "rounded-3xl relative overflow-hidden",
        variantClasses,
        interactive &&
          "transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0086FF]/55 hover:shadow-[0_16px_42px_rgba(0,134,255,0.18)]",
        hatch && "bg-hatch-subtle",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
