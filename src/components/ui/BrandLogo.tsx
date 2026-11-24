import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

/**
 * Estrela de 8 pontas oficial (#0086FF) presente em 02_typography_sf_pro.png e 03_colors_palette.jpg
 */
export function BrandStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d="M18 1L21.6 10.6L30.8 6.2L26.4 15.4L36 19L26.4 22.6L30.8 31.8L21.6 27.4L18 35L14.4 27.4L5.2 31.8L9.6 22.6L0 19L9.6 15.4L5.2 6.2L14.4 10.6L18 1Z"
        fill="#0086FF"
      />
    </svg>
  );
}

export function BrandLogo({
  className,
  size = "md",
  showSubtitle = false,
}: BrandLogoProps) {
  const starSize =
    size === "sm" ? "w-5 h-5" : size === "lg" ? "w-8 h-8" : "w-6 h-6";
  const textSize =
    size === "sm"
      ? "text-base"
      : size === "lg"
      ? "text-2xl"
      : "text-[1.15rem]";

  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-[#0086FF]/35 blur-md" />
        <BrandStar className={cn("relative", starSize)} />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-semibold tracking-[-0.03em] text-white",
            textSize
          )}
        >
          Gabarito<span className="font-light text-[#92DEFF]">Livre</span>
        </span>
        {showSubtitle && (
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#94A3B8] mt-1">
            Open Source Concursos
          </span>
        )}
      </div>
    </div>
  );
}
