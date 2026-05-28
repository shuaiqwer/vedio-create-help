import { create } from "zustand";

import { type AiProvider, DEFAULT_LOCAL_AI_BASE_URL, pickDefaultModel } from "@/lib/ai";

type StudioState = {
  selectedShot: string;
  timelineZoom: number;
  renderStatus: "rendering" | "ready";
  aiProvider: AiProvider;
  localAiBaseUrl: string;
  localAiModel: string;
  openAiModel: string;
  setSelectedShot: (shotId: string) => void;
  setTimelineZoom: (zoom: number) => void;
  setRenderStatus: (status: "rendering" | "ready") => void;
  setAiProvider: (provider: AiProvider) => void;
  setLocalAiBaseUrl: (baseUrl: string) => void;
  setLocalAiModel: (model: string) => void;
  setOpenAiModel: (model: string) => void;
};

export const useStudioStore = create<StudioState>((set) => ({
  selectedShot: "SHOT-02",
  timelineZoom: 1,
  renderStatus: "rendering",
  aiProvider: "local",
  localAiBaseUrl: DEFAULT_LOCAL_AI_BASE_URL,
  localAiModel: pickDefaultModel("local"),
  openAiModel: pickDefaultModel("openai"),
  setSelectedShot: (selectedShot) => set({ selectedShot }),
  setTimelineZoom: (timelineZoom) => set({ timelineZoom }),
  setRenderStatus: (renderStatus) => set({ renderStatus }),
  setAiProvider: (aiProvider) => set({ aiProvider }),
  setLocalAiBaseUrl: (localAiBaseUrl) => set({ localAiBaseUrl }),
  setLocalAiModel: (localAiModel) => set({ localAiModel }),
  setOpenAiModel: (openAiModel) => set({ openAiModel })
}));