"use client";

import { useCallback, useEffect, useState } from "react";
import { BancaStudyRepository } from "@/lib/repositories/banca-study-repository";
import { useStudy } from "@/providers/study-provider";
import type {
  BancaFlashcard,
  BancaSlug,
  BancaUserProgressState,
  SrsRating,
} from "@/types/banca";

const EVENT_NAME = "gabarito_banca_study_updated";

function notifyBancaListeners(banca: BancaSlug) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { banca } }));
  }
}

export function useBancaStudy(banca: BancaSlug = "fgv") {
  const { user, connectionVersion } = useStudy();
  const [progress, setProgress] = useState<BancaUserProgressState>(() =>
    BancaStudyRepository.getLocal(banca)
  );
  const [syncingBanca, setSyncingBanca] = useState(false);

  // Carrega LocalStorage imediatamente no cliente
  useEffect(() => {
    setProgress(BancaStudyRepository.getLocal(banca));
  }, [banca]);

  // Escuta atualizações disparadas em outros componentes (ex: salvar card em /questoes)
  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ banca?: BancaSlug }>;
      if (!custom.detail?.banca || custom.detail.banca === banca) {
        setProgress(BancaStudyRepository.getLocal(banca));
      }
    };
    window.addEventListener(EVENT_NAME, handler);
    return () => window.removeEventListener(EVENT_NAME, handler);
  }, [banca]);

  // Sincroniza com nuvem quando autenticado
  useEffect(() => {
    if (!user) return;
    let active = true;
    setSyncingBanca(true);
    BancaStudyRepository.syncWithCloud(banca)
      .then((merged) => {
        if (active) setProgress(merged);
      })
      .finally(() => {
        if (active) setSyncingBanca(false);
      });
    return () => {
      active = false;
    };
  }, [banca, user, connectionVersion]);

  const reviewCard = useCallback(
    async (cardId: string, rating: SrsRating) => {
      const next = await BancaStudyRepository.reviewFlashcard(
        banca,
        cardId,
        rating
      );
      setProgress(next);
      notifyBancaListeners(banca);
      return next;
    },
    [banca]
  );

  const addCustomCard = useCallback(
    async (
      input: Omit<BancaFlashcard, "id" | "banca" | "kind" | "createdAt">
    ) => {
      const res = await BancaStudyRepository.addCustomFlashcard(banca, input);
      setProgress(res.state);
      notifyBancaListeners(banca);
      return res.created;
    },
    [banca]
  );

  const deleteCustomCard = useCallback(
    async (cardId: string) => {
      const next = await BancaStudyRepository.deleteCustomFlashcard(
        banca,
        cardId
      );
      setProgress(next);
      notifyBancaListeners(banca);
      return next;
    },
    [banca]
  );

  const toggleFlowchartDone = useCallback(
    async (flowchartId: string) => {
      const next = await BancaStudyRepository.toggleFlowchartCompleted(
        banca,
        flowchartId
      );
      setProgress(next);
      notifyBancaListeners(banca);
      return next;
    },
    [banca]
  );

  const toggleTipDone = useCallback(
    async (tipId: string) => {
      const next = await BancaStudyRepository.toggleTipMastered(banca, tipId);
      setProgress(next);
      notifyBancaListeners(banca);
      return next;
    },
    [banca]
  );

  const completeSprint = useCallback(async () => {
    const next = await BancaStudyRepository.recordSprintCompleted(banca);
    setProgress(next);
    notifyBancaListeners(banca);
    return next;
  }, [banca]);

  const registerDuelAttempt = useCallback(
    async (isCorrect: boolean, streak: number) => {
      const next = await BancaStudyRepository.recordDuelResult(
        banca,
        isCorrect,
        streak
      );
      setProgress(next);
      notifyBancaListeners(banca);
      return next;
    },
    [banca]
  );

  const importBackup = useCallback(
    async (rawJson: string) => {
      const next = await BancaStudyRepository.importBackupJson(banca, rawJson);
      setProgress(next);
      notifyBancaListeners(banca);
      return next;
    },
    [banca]
  );

  const exportBackup = useCallback(() => {
    return BancaStudyRepository.exportBackupJson(banca);
  }, [banca]);

  return {
    progress,
    syncingBanca,
    reviewCard,
    addCustomCard,
    deleteCustomCard,
    toggleFlowchartDone,
    toggleTipDone,
    completeSprint,
    registerDuelAttempt,
    exportBackup,
    importBackup,
  };
}
