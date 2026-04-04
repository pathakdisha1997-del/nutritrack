"use client";

import { useMemo } from "react";

import { calculateMetrics } from "@/lib/calculations";
import { usePlannerStore } from "@/store/plannerStore";
import { useUserStore } from "@/store/userStore";

export const useDietPlanner = () => {
  const { profile, setProfile } = useUserStore();
  const { latestPlan, setPlan, clearPlan } = usePlannerStore();
  const metrics = useMemo(() => calculateMetrics(profile), [profile]);

  return {
    profile,
    setProfile,
    metrics,
    latestPlan,
    setPlan,
    clearPlan,
  };
};
