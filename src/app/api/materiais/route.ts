import { NextRequest, NextResponse } from "next/server";
import {
  ALL_HIGHLIGHTED_LAWS,
  ALL_STUDY_PACKAGES,
  getStudyPackageByDiscipline,
  getStudyPackageBySlug,
} from "@/content/materiais";
import { resolveBancaContent } from "@/content/bancas/multi-banca-content";
import type { BancaSlug } from "@/types/banca";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const discipline = searchParams.get("discipline");
  const banca = searchParams.get("banca");

  if (slug) {
    const pkg = getStudyPackageBySlug(slug);
    if (!pkg) {
      return NextResponse.json(
        { error: "Disciplina não encontrada no acervo de materiais." },
        { status: 404 }
      );
    }
    return NextResponse.json({ item: pkg });
  }

  if (discipline) {
    const pkg = getStudyPackageByDiscipline(discipline);
    if (!pkg) {
      return NextResponse.json(
        { error: "Disciplina não encontrada." },
        { status: 404 }
      );
    }
    return NextResponse.json({ item: pkg });
  }

  if (banca) {
    const slugBanca = banca.toLowerCase() as BancaSlug;
    const bundle = resolveBancaContent(slugBanca, "geral");
    return NextResponse.json({
      banca: slugBanca,
      total: bundle.references.length,
      references: bundle.references,
      tips: bundle.tips,
    });
  }

  return NextResponse.json({
    totalDisciplines: ALL_STUDY_PACKAGES.length,
    deepPackagesCount: ALL_STUDY_PACKAGES.filter(
      (p) => p.tier === "lote_1_aprofundado"
    ).length,
    highlightedLawsCount: ALL_HIGHLIGHTED_LAWS.length,
    openSourcesCount: ALL_STUDY_PACKAGES.reduce(
      (acc, p) => acc + p.openSources.length,
      0
    ),
    items: ALL_STUDY_PACKAGES.map((p) => ({
      slug: p.slug,
      discipline: p.discipline,
      module: p.module,
      cluster: p.cluster,
      tier: p.tier,
      applicableBancas: p.applicableBancas,
      applicableCareers: p.applicableCareers,
      questionsCount: p.questionsCount,
      topicsCount: p.essentialTopics.length,
      lawsCount: p.highlightedLaws.length,
      openSourcesCount: p.openSources.length,
    })),
  });
}
