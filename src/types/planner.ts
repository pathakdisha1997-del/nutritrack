import type { UserMetrics, UserProfile } from "@/types/user";

export interface MealItem {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DailyPlan {
  day: string;
  breakfast: MealItem[];
  lunch: MealItem[];
  snack: MealItem[];
  dinner: MealItem[];
}

export interface DietPlan {
  createdAt: string;
  profile: UserProfile;
  metrics: UserMetrics;
  days: DailyPlan[];
  aiSummary?: string;
}

export interface PlannerFormInput extends UserProfile {
  duration: "daily" | "weekly";
}
