import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  theme?: "light" | "dark";
}

/**
 * Ícone de estrela oficial da marca GabaritoLivre
 */
export function BrandStar({
  className,
  fill = "currentColor",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 text-light-primary", className)}
      aria-hidden="true"
    >
      <path
        d="M12 1L14.6 7.4L21.5 6.2L17.4 11.8L22.5 16.5L15.6 17.1L15 23L10.8 18.2L4.5 20.5L6.8 14.1L1.5 10.5L7.9 8.6L6.8 2L12 1Z"
        fill={fill}
      />
    </svg>
  );
}

export function BrandLogo({
  className,
  size = "md",
  showSubtitle = false,
  theme = "light",
}: BrandLogoProps) {
  const starSize =
    size === "sm"
      ? "w-5 h-5"
      : size === "lg"
      ? "w-7 h-7"
      : "w-5 h-5 md:w-[22px] md:h-[22px]";
  const textSize =
    size === "sm"
      ? "text-title-md"
      : size === "lg"
      ? "text-headline-md"
      : "text-title-md md:text-title-lg";

  const isDark = theme === "dark";

  return (
    <div className={cn("inline-flex items-center gap-2 select-none", className)}>
      <BrandStar
        className={starSize}
        fill={isDark ? "#38BDF8" : "currentColor"}
      />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-headline tracking-tight",
            isDark ? "text-dark-on-surface" : "text-light-on-surface",
            textSize
          )}
        >
          Gabarito
          <span
            className={cn(
              "font-normal",
              isDark ? "text-dark-secondary" : "text-light-primary"
            )}
          >
            Livre
          </span>
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "text-[10px] font-medium uppercase tracking-[0.14em] mt-1",
              isDark
                ? "text-dark-on-surface-variant"
                : "text-light-on-surface-variant"
            )}
          >
            Open Source Concursos
          </span>
        )}
      </div>
    </div>
  );
}
