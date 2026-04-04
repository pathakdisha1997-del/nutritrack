import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { DietPlan } from "@/types/planner";

interface PlannerStore {
  latestPlan: DietPlan | null;
  setPlan: (plan: DietPlan) => void;
  clearPlan: () => void;
}

export const usePlannerStore = create<PlannerStore>()(
  persist(
    (set) => ({
      latestPlan: null,
      setPlan: (plan) => set({ latestPlan: plan }),
      clearPlan: () => set({ latestPlan: null }),
    }),
    { name: "nutritrack-planner" },
  ),
);
