export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very-active";

export type UserGoal =
  | "lose-weight"
  | "gain-weight"
  | "maintain-weight"
  | "build-muscle"
  | "improve-stamina";

export type Gender = "male" | "female" | "other";

export type DietPreference = "vegan" | "vegetarian" | "non-vegetarian";

export interface UserProfile {
  age: number;
  gender: Gender;
  weightKg: number;
  heightCm: number;
  activityLevel: ActivityLevel;
  goal: UserGoal;
  dietPreference: DietPreference;
  waterGoalMl: number;
}

export interface UserMetrics {
  bmi: number;
  bmr: number;
  tdee: number;
  targetCalories: number;
}
