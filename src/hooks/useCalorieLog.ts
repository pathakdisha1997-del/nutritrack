"use client";

import { useMemo } from "react";

import { useMealStore } from "@/store/mealStore";

export const useCalorieLog = () => {
  const { getTodayLog, addItems, clearToday } = useMealStore();
  const items = getTodayLog();

  const totalCalories = useMemo(() => items.reduce((sum, item) => sum + item.calories, 0), [items]);

  const byMeal = useMemo(
    () =>
      items.reduce(
        (acc, item) => {
          acc[item.mealTime] += item.calories;
          return acc;
        },
        { morning: 0, afternoon: 0, evening: 0 },
      ),
    [items],
  );

  return {
    items,
    totalCalories,
    byMeal,
    addItems,
    clearToday,
  };
};
