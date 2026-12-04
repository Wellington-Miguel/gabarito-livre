import type { BancaFlashcard } from "@/types/banca";
import { FGV_CURATED_FLASHCARDS } from "./flashcards";
import { FGV_FLOWCHARTS } from "./flowcharts";
import { FGV_TIPS, FGV_CONFUSING_PAIRS_DUELS } from "./tips-and-duels";
import { FGV_BANCA_REFERENCES } from "./references";
import generatedOllamaRaw from "./generated-ollama.json";

const generatedCards = (generatedOllamaRaw as unknown as BancaFlashcard[]) ?? [];

export const FGV_ALL_FLASHCARDS: BancaFlashcard[] = [
  ...FGV_CURATED_FLASHCARDS,
  ...generatedCards,
];

export {
  FGV_FLOWCHARTS,
  FGV_TIPS,
  FGV_CONFUSING_PAIRS_DUELS,
  FGV_BANCA_REFERENCES,
};
