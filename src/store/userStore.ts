import { create } from "zustand";
import { persist } from "zustand/middleware";

import { calculateWaterGoalMl } from "@/lib/calculations";
import type { UserProfile } from "@/types/user";

const defaultProfile: UserProfile = {
  age: 24,
  gender: "male",
  weightKg: 70,
  heightCm: 170,
  activityLevel: "moderate",
  goal: "maintain-weight",
  dietPreference: "vegetarian",
  waterGoalMl: calculateWaterGoalMl(70),
};

interface UserStore {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      setProfile: (profile) => set({ profile }),
    }),
    {
      name: "nutritrack-user",
      version: 2,
      migrate: (persistedState) => {
        const state = persistedState as { profile?: Partial<UserProfile> };
        return {
          profile: {
            ...defaultProfile,
            ...state?.profile,
            dietPreference: state?.profile?.dietPreference ?? "vegetarian",
          },
        };
      },
    },
  ),
);
