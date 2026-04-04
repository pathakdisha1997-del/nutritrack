import type { DailyPlan, DietPlan, MealItem } from "@/types/planner";
import type { UserMetrics, UserProfile } from "@/types/user";

const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const meal = (name: string, calories: number, protein = 8, carbs = 20, fat = 8): MealItem => ({
  name,
  calories,
  protein,
  carbs,
  fat,
});

interface MealTemplate {
  breakfast: MealItem[];
  lunch: MealItem[];
  snack: MealItem[];
  dinner: MealItem[];
}

const mealPools: Record<UserProfile["dietPreference"], MealTemplate[]> = {
  vegan: [
    {
      breakfast: [meal("Overnight oats with chia and banana", 320, 11, 50, 8), meal("Black coffee", 5, 0, 1, 0)],
      lunch: [meal("Rajma with brown rice", 520, 18, 82, 10), meal("Mixed salad", 80, 3, 12, 2)],
      snack: [meal("Roasted chickpeas + coconut water", 210, 9, 28, 6)],
      dinner: [meal("Tofu stir-fry with millet", 460, 24, 48, 16)],
    },
    {
      breakfast: [meal("Poha with peanuts and sprouts", 340, 10, 48, 12), meal("Lemon water", 8, 0, 2, 0)],
      lunch: [meal("Masoor dal khichdi", 500, 19, 76, 10), meal("Cucumber-carrot salad", 60, 2, 11, 1)],
      snack: [meal("Fruit bowl with pumpkin seeds", 190, 6, 26, 7)],
      dinner: [meal("Soy chunk curry with roti", 470, 28, 44, 15)],
    },
    {
      breakfast: [meal("Smoothie bowl with soy milk and oats", 330, 13, 47, 9), meal("Green tea", 5, 0, 1, 0)],
      lunch: [meal("Chole with quinoa", 515, 20, 72, 14), meal("Sauteed vegetables", 70, 3, 10, 2)],
      snack: [meal("Almonds + apple", 220, 6, 22, 12)],
      dinner: [meal("Lentil soup with whole wheat bread", 440, 22, 50, 12)],
    },
  ],
  vegetarian: [
    {
      breakfast: [meal("Oats with banana and milk", 330, 15, 46, 9), meal("Green tea", 5, 0, 1, 0)],
      lunch: [meal("Dal with brown rice", 510, 20, 78, 10), meal("Cucumber raita", 95, 6, 7, 4)],
      snack: [meal("Almonds + buttermilk", 220, 9, 12, 12)],
      dinner: [meal("Paneer tikka with salad and roti", 480, 27, 38, 18)],
    },
    {
      breakfast: [meal("Vegetable upma + curd", 350, 12, 50, 11), meal("Herbal tea", 5, 0, 1, 0)],
      lunch: [meal("Rajma chawal", 540, 19, 85, 11), meal("Kachumber salad", 65, 2, 11, 2)],
      snack: [meal("Greek yogurt with berries", 190, 13, 20, 6)],
      dinner: [meal("Palak paneer with 2 phulkas", 470, 24, 36, 17)],
    },
    {
      breakfast: [meal("Besan chilla with mint chutney", 320, 14, 30, 12), meal("Masala chai (low sugar)", 45, 1, 7, 1)],
      lunch: [meal("Sambar rice with vegetable poriyal", 505, 17, 78, 10), meal("Curd", 80, 4, 5, 4)],
      snack: [meal("Roasted makhana and fruit", 200, 7, 26, 7)],
      dinner: [meal("Tofu-paneer bhurji with millet roti", 460, 26, 35, 16)],
    },
  ],
  "non-vegetarian": [
    {
      breakfast: [meal("Egg bhurji with whole wheat toast", 340, 22, 28, 15), meal("Black coffee", 5, 0, 1, 0)],
      lunch: [meal("Grilled chicken with rice and dal", 560, 38, 62, 15), meal("Salad", 60, 2, 10, 2)],
      snack: [meal("Buttermilk + nuts", 210, 9, 10, 13)],
      dinner: [meal("Fish curry with 2 rotis", 500, 33, 42, 18)],
    },
    {
      breakfast: [meal("Boiled eggs and poha", 360, 20, 40, 14), meal("Green tea", 5, 0, 1, 0)],
      lunch: [meal("Egg curry with brown rice", 545, 30, 60, 20), meal("Cucumber salad", 50, 2, 9, 1)],
      snack: [meal("Greek yogurt + fruit", 190, 12, 22, 5)],
      dinner: [meal("Chicken stew with millet", 485, 35, 38, 16)],
    },
    {
      breakfast: [meal("Omelette wrap with vegetables", 350, 24, 30, 14), meal("Lemon water", 8, 0, 2, 0)],
      lunch: [meal("Tuna/chickpea salad bowl", 500, 34, 44, 16), meal("Soup", 70, 4, 10, 2)],
      snack: [meal("Roasted chana + coconut water", 190, 8, 26, 5)],
      dinner: [meal("Prawn stir-fry with quinoa", 470, 32, 42, 14)],
    },
  ],
};

const adjustCalories = (items: MealItem[], ratio: number) =>
  items.map((item) => ({
    ...item,
    calories: Math.max(40, Math.round(item.calories * ratio)),
  }));

const totalMealCalories = (template: MealTemplate) =>
  [...template.breakfast, ...template.lunch, ...template.snack, ...template.dinner].reduce(
    (sum, item) => sum + item.calories,
    0,
  );

export const buildDietPlan = ({
  profile,
  metrics,
  duration,
}: {
  profile: UserProfile;
  metrics: UserMetrics;
  duration: "daily" | "weekly";
}): DietPlan => {
  const preference = profile.dietPreference ?? "vegetarian";
  const pool = mealPools[preference];
  const dayCount = duration === "daily" ? 1 : 7;

  const days: DailyPlan[] = Array.from({ length: dayCount }, (_, index) => {
    const template = pool[index % pool.length];
    const ratio = metrics.targetCalories / Math.max(totalMealCalories(template), 1);

    return {
      day: dayNames[index],
      breakfast: adjustCalories(template.breakfast, ratio),
      lunch: adjustCalories(template.lunch, ratio),
      snack: adjustCalories(template.snack, ratio),
      dinner: adjustCalories(template.dinner, ratio),
    };
  });

  return {
    createdAt: new Date().toISOString(),
    profile,
    metrics,
    days,
  };
};
