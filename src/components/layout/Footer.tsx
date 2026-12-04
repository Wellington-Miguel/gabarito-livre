import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <p className="font-label text-label-lg text-light-on-surface">
            Gabarito Livre
          </p>
          <p className="font-label text-label-sm text-light-on-surface-variant">
            Estudo gratuito para concursos.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 sm:gap-6 font-label text-label-sm text-light-on-surface-variant">
          <Link
            href="/materiais"
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Materiais
          </Link>
          <Link
            href="/bancas"
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Banca em Foco
          </Link>
          <Link
            href="/questoes"
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Questões
          </Link>
          <Link
            href="/provas"
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Simulados
          </Link>
          <Link
            href="/desempenho"
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Desempenho
          </Link>
        </div>
      </div>
    </footer>
  );
}

