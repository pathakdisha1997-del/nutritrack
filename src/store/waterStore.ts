import { create } from "zustand";
import { persist } from "zustand/middleware";

import { getDateKey } from "@/lib/utils";

interface DailyWaterLog {
  date: string;
  totalMl: number;
}

interface WaterStore {
  goalMl: number;
  history: DailyWaterLog[];
  setGoalMl: (goalMl: number) => void;
  addIntake: (amountMl: number) => void;
  resetToday: () => void;
  getTodayMl: () => number;
  getStreak: () => number;
}

const upsertHistory = (history: DailyWaterLog[], date: string, delta: number): DailyWaterLog[] => {
  const existing = history.find((entry) => entry.date === date);
  if (existing) {
    return history.map((entry) =>
      entry.date === date ? { ...entry, totalMl: Math.max(0, entry.totalMl + delta) } : entry,
    );
  }

  return [...history, { date, totalMl: Math.max(0, delta) }];
};

export const useWaterStore = create<WaterStore>()(
  persist(
    (set, get) => ({
      goalMl: 2000,
      history: [],
      setGoalMl: (goalMl) => set({ goalMl }),
      addIntake: (amountMl) => {
        const date = getDateKey();
        const history = upsertHistory(get().history, date, amountMl);
        set({ history });
      },
      resetToday: () => {
        const date = getDateKey();
        const history = get().history.map((entry) =>
          entry.date === date ? { ...entry, totalMl: 0 } : entry,
        );
        set({ history });
      },
      getTodayMl: () => {
        const today = getDateKey();
        return get().history.find((entry) => entry.date === today)?.totalMl ?? 0;
      },
      getStreak: () => {
        const sorted = [...get().history].sort((a, b) => (a.date < b.date ? 1 : -1));
        let streak = 0;
        const cursor = new Date();

        for (const entry of sorted) {
          const expected = cursor.toISOString().slice(0, 10);
          if (entry.date !== expected) break;
          if (entry.totalMl < get().goalMl) break;
          streak += 1;
          cursor.setDate(cursor.getDate() - 1);
        }

        return streak;
      },
    }),
    { name: "nutritrack-water" },
  ),
);
