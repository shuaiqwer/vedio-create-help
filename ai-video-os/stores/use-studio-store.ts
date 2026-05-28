import { create } from "zustand";

type StudioState = {
  selectedShot: string;
  timelineZoom: number;
  renderStatus: "rendering" | "ready";
  setSelectedShot: (shotId: string) => void;
  setTimelineZoom: (zoom: number) => void;
  setRenderStatus: (status: "rendering" | "ready") => void;
};

export const useStudioStore = create<StudioState>((set) => ({
  selectedShot: "SHOT-02",
  timelineZoom: 1,
  renderStatus: "rendering",
  setSelectedShot: (selectedShot) => set({ selectedShot }),
  setTimelineZoom: (timelineZoom) => set({ timelineZoom }),
  setRenderStatus: (renderStatus) => set({ renderStatus })
}));