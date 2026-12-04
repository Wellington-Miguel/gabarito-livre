"use client";

import { useCallback, useEffect, useState } from "react";
import { MaterialsRepository } from "@/lib/repositories/materials-repository";
import { useStudy } from "@/providers/study-provider";
import type { MaterialUserProgressState } from "@/types/materials";

export function useMaterialsStudy() {
  const { user } = useStudy();
  const [progress, setProgress] = useState<MaterialUserProgressState>(() =>
    MaterialsRepository.getLocalProgress()
  );

  useEffect(() => {
    setProgress(MaterialsRepository.getLocalProgress());
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void MaterialsRepository.syncProgressWithCloud().then((merged) => {
      if (active) setProgress(merged);
    });
    return () => {
      active = false;
    };
  }, [user]);

  const toggleStudiedDiscipline = useCallback(async (slug: string) => {
    const next = await MaterialsRepository.toggleStudiedDiscipline(slug);
    setProgress(next);
    return next;
  }, []);

  const toggleBookmarkedLaw = useCallback(async (lawId: string) => {
    const next = await MaterialsRepository.toggleBookmarkedLaw(lawId);
    setProgress(next);
    return next;
  }, []);

  const toggleTopicCompleted = useCallback(async (topicKey: string) => {
    const next = await MaterialsRepository.toggleTopicCompleted(topicKey);
    setProgress(next);
    return next;
  }, []);

  const recordPdfExported = useCallback(async (slug: string) => {
    const next = await MaterialsRepository.recordPdfExported(slug);
    setProgress(next);
    return next;
  }, []);

  return {
    progress,
    toggleStudiedDiscipline,
    toggleBookmarkedLaw,
    toggleTopicCompleted,
    recordPdfExported,
  };
}
