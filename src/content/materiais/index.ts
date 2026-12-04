import type { DisciplineCluster, DisciplineStudyPackage } from "@/types/materials";
import { ALL_HIGHLIGHTED_LAWS, ALL_STUDY_PACKAGES } from "./all-disciplines-builder";

export const CLUSTER_META: Record<
  DisciplineCluster | "all",
  { label: string; shortLabel: string; badgeClass: string }
> = {
  all: {
    label: "Todas as Áreas (61)",
    shortLabel: "Todas",
    badgeClass: "bg-white/[0.06] text-white border-white/[0.12]",
  },
  juridico_policial: {
    label: "Direito, Legislação & Policial",
    shortLabel: "Jurídico & Policial",
    badgeClass: "bg-[#0086FF]/15 text-[#92DEFF] border-[#0086FF]/35",
  },
  linguagens_humanas: {
    label: "Linguagens, Educação & Humanidades",
    shortLabel: "Linguagens & Educação",
    badgeClass: "bg-purple-500/15 text-purple-300 border-purple-400/35",
  },
  gestao_contabeis: {
    label: "Administração, Contabilidade & Controle",
    shortLabel: "Gestão & Contábeis",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-400/35",
  },
  exatas_ti: {
    label: "Exatas, RLM & Tecnologia da Informação",
    shortLabel: "Exatas & TI",
    badgeClass: "bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35",
  },
  saude_biologicas: {
    label: "Saúde, SUS, Medicina & Biológicas",
    shortLabel: "Saúde & SUS",
    badgeClass: "bg-rose-500/15 text-rose-300 border-rose-400/35",
  },
  engenharia_ciencias: {
    label: "Engenharia, Arquitetura & Ciências",
    shortLabel: "Engenharia & Ciências",
    badgeClass: "bg-cyan-500/15 text-cyan-300 border-cyan-400/35",
  },
  regional_geral: {
    label: "Atualidades, Realidade Regional & Gerais",
    shortLabel: "Atualidades & Regional",
    badgeClass: "bg-indigo-500/15 text-indigo-300 border-indigo-400/35",
  },
};

export function getStudyPackageBySlug(
  slug: string
): DisciplineStudyPackage | undefined {
  return ALL_STUDY_PACKAGES.find((p) => p.slug === slug);
}

export function getStudyPackageByDiscipline(
  discipline: string
): DisciplineStudyPackage | undefined {
  return ALL_STUDY_PACKAGES.find((p) => p.discipline === discipline);
}

export { ALL_STUDY_PACKAGES, ALL_HIGHLIGHTED_LAWS };
