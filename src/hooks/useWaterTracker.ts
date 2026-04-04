"use client";

import { useMemo } from "react";

import { useWaterStore } from "@/store/waterStore";

export const useWaterTracker = () => {
  const { goalMl, history, addIntake, setGoalMl, getTodayMl, getStreak } = useWaterStore();

  const todayMl = getTodayMl();
  const progress = useMemo(() => Math.min(100, (todayMl / Math.max(goalMl, 1)) * 100), [goalMl, todayMl]);
  const streak = getStreak();

  return {
    goalMl,
    history,
    addIntake,
    setGoalMl,
    todayMl,
    progress,
    streak,
  };
};
