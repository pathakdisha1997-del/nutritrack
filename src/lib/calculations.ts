import type { ActivityLevel, Gender, UserGoal, UserMetrics, UserProfile } from "@/types/user";

const activityMultiplier: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  "very-active": 1.9,
};

const goalAdjustment: Record<UserGoal, number> = {
  "lose-weight": -500,
  "gain-weight": 350,
  "maintain-weight": 0,
  "build-muscle": 250,
  "improve-stamina": 150,
};

export const calculateBMI = (weightKg: number, heightCm: number) => {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
};

export const calculateBMR = (gender: Gender, age: number, weightKg: number, heightCm: number) => {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;

  if (gender === "male") return base + 5;
  if (gender === "female") return base - 161;

  return base - 78;
};

export const calculateTDEE = (bmr: number, activity: ActivityLevel) => bmr * activityMultiplier[activity];

export const calculateTargetCalories = (tdee: number, goal: UserGoal) =>
  Math.max(1200, tdee + goalAdjustment[goal]);

export const calculateWaterGoalMl = (weightKg: number) => Math.round(weightKg * 35);

export const calculateMetrics = (profile: UserProfile): UserMetrics => {
  const bmi = calculateBMI(profile.weightKg, profile.heightCm);
  const bmr = calculateBMR(profile.gender, profile.age, profile.weightKg, profile.heightCm);
  const tdee = calculateTDEE(bmr, profile.activityLevel);
  const targetCalories = calculateTargetCalories(tdee, profile.goal);

  return { bmi, bmr, tdee, targetCalories };
};
