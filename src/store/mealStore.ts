import { create } from "zustand";
import { persist } from "zustand/middleware";

import { getDateKey } from "@/lib/utils";

interface MealItem {
  id: string;
  name: string;
  calories: number;
  mealTime: "morning" | "afternoon" | "evening";
}

interface DailyMealLog {
  date: string;
  items: MealItem[];
}

interface MealStore {
  logs: DailyMealLog[];
  addItems: (items: MealItem[]) => void;
  getTodayLog: () => MealItem[];
  clearToday: () => void;
}

const upsertDailyLog = (logs: DailyMealLog[], date: string, items: MealItem[]) => {
  const existing = logs.find((entry) => entry.date === date);
  if (!existing) {
    return [...logs, { date, items }];
  }
  return logs.map((entry) => (entry.date === date ? { ...entry, items: [...entry.items, ...items] } : entry));
};

export const useMealStore = create<MealStore>()(
  persist(
    (set, get) => ({
      logs: [],
      addItems: (items) => {
        const date = getDateKey();
        const logs = upsertDailyLog(get().logs, date, items);
        set({ logs });
      },
      getTodayLog: () => get().logs.find((entry) => entry.date === getDateKey())?.items ?? [],
      clearToday: () => {
        const date = getDateKey();
        set({ logs: get().logs.map((entry) => (entry.date === date ? { ...entry, items: [] } : entry)) });
      },
    }),
    { name: "nutritrack-meal" },
  ),
);
