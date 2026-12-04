import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-display-lg",
        "text-display-lg-mobile",
        "text-headline-lg",
        "text-headline-md",
        "text-title-lg",
        "text-title-md",
        "text-body-lg",
        "text-body-md",
        "text-label-lg",
        "text-label-sm",
        "text-mono-md",
      ],
      "font-family": [
        "font-display",
        "font-headline",
        "font-title",
        "font-body",
        "font-label",
        "font-mono",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return customTwMerge(clsx(inputs));
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("pt-BR").format(n);
}

export function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  const pad = (v: number) => String(v).padStart(2, "0");
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getQuestionTypeLabel(qType: string): string {
  switch (qType) {
    case "multiple_choice_5":
      return "A–E (5 alt.)";
    case "multiple_choice_4":
      return "A–D (4 alt.)";
    case "certo_errado":
      return "Certo / Errado";
    default:
      return qType;
  }
}

export function disciplineToSlug(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getMaterialHref(discipline: string, tab?: string): string {
  const slug = disciplineToSlug(discipline);
  return tab ? `/materiais/${slug}?tab=${encodeURIComponent(tab)}` : `/materiais/${slug}`;
}
