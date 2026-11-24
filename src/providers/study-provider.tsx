"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { User } from "@supabase/supabase-js";
import {
  getSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import { AnswerRepository } from "@/lib/repositories/answer-repository";
import type { AnswerRecord, SubmitAnswerInput } from "@/types/database";

const COMFORT_KEY = "gabarito_livre_reading_comfort";

interface StudyContextValue {
  user: User | null;
  authLoading: boolean;
  syncing: boolean;
  lastSyncedCount: number;
  answersMap: Record<string, AnswerRecord>;
  answersList: AnswerRecord[];
  readingComfort: boolean;
  toggleReadingComfort: () => void;
  submitAnswer: (input: SubmitAnswerInput) => Promise<AnswerRecord>;
  syncNow: () => Promise<number>;
  signOut: () => Promise<void>;
  connectionVersion: number;
  refreshConnection: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncedCount, setLastSyncedCount] = useState(0);
  const [answersMap, setAnswersMap] = useState<Record<string, AnswerRecord>>(
    {}
  );
  const [readingComfort, setReadingComfort] = useState(false);
  const [connectionVersion, setConnectionVersion] = useState(0);

  const refreshConnection = useCallback(() => {
    setConnectionVersion((v) => v + 1);
  }, []);

  // Inicializa conforto de leitura e histórico local imediato (Zero Fricção)
  useEffect(() => {
    setAnswersMap(AnswerRepository.getLocalMap());
    const savedComfort = window.localStorage.getItem(COMFORT_KEY);
    if (savedComfort === "1") {
      setReadingComfort(true);
    }
  }, []);

  const syncNow = useCallback(async (): Promise<number> => {
    if (!isSupabaseConfigured()) return 0;
    setSyncing(true);
    try {
      const { map, syncedCount } =
        await AnswerRepository.syncAndFetchCloudAnswers();
      setAnswersMap({ ...map });
      if (syncedCount > 0) {
        setLastSyncedCount(syncedCount);
      }
      return syncedCount;
    } finally {
      setSyncing(false);
    }
  }, []);

  // Observa sessão Supabase Auth e dispara sync automático LocalStorage -> RPC submit_answer
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setAuthLoading(false);
      return;
    }

    const supabase = getSupabaseBrowserClient();

    supabase.auth
      .getUser()
      .then(({ data }) => {
        const currentUser = data.user ?? null;
        setUser(currentUser);
        setAuthLoading(false);
        if (currentUser) {
          void syncNow();
        }
      })
      .catch(() => {
        setAuthLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (nextUser) {
        void syncNow();
      } else {
        setAnswersMap(AnswerRepository.getLocalMap());
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [connectionVersion, syncNow]);

  const toggleReadingComfort = useCallback(() => {
    setReadingComfort((prev) => {
      const next = !prev;
      window.localStorage.setItem(COMFORT_KEY, next ? "1" : "0");
      return next;
    });
  }, []);

  const submitAnswer = useCallback(
    async (input: SubmitAnswerInput): Promise<AnswerRecord> => {
      const record = await AnswerRepository.submitAnswer(
        input,
        user?.id ?? null
      );
      setAnswersMap((prev) => ({
        ...prev,
        [record.question_hash]: record,
      }));
      return record;
    },
    [user?.id]
  );

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured()) {
      const supabase = getSupabaseBrowserClient();
      await supabase.auth.signOut();
    }
    setUser(null);
  }, []);

  const answersList = useMemo(() => {
    return Object.values(answersMap).sort(
      (a, b) =>
        new Date(b.answered_at).getTime() - new Date(a.answered_at).getTime()
    );
  }, [answersMap]);

  const value = useMemo<StudyContextValue>(
    () => ({
      user,
      authLoading,
      syncing,
      lastSyncedCount,
      answersMap,
      answersList,
      readingComfort,
      toggleReadingComfort,
      submitAnswer,
      syncNow,
      signOut,
      connectionVersion,
      refreshConnection,
    }),
    [
      user,
      authLoading,
      syncing,
      lastSyncedCount,
      answersMap,
      answersList,
      readingComfort,
      toggleReadingComfort,
      submitAnswer,
      syncNow,
      signOut,
      connectionVersion,
      refreshConnection,
    ]
  );

  return (
    <StudyContext.Provider value={value}>{children}</StudyContext.Provider>
  );
}

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error("useStudy deve ser usado dentro de <StudyProvider />");
  }
  return ctx;
}
