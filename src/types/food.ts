export type FoodCategorySlug =
  | "fruits"
  | "vegetables"
  | "grains"
  | "dairy"
  | "nuts"
  | "proteins"
  | "legumes"
  | "beverages";

export interface Nutrients {
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  vitamins: string[];
  minerals: string[];
}

export interface FoodItem {
  id: string;
  slug: string;
  name: string;
  category: FoodCategorySlug;
  calories: number;
  servingSize: string;
  nutrients: Nutrients;
  benefits: string[];
  tips: string[];
}

export interface FoodCategory {
  id: FoodCategorySlug;
  title: string;
  description: string;
  accent: string;
  emoji: string;
}

export interface ParsedFoodEntry {
  input: string;
  matchedFood: FoodItem;
  quantity: number;
  calories: number;
  mealTime: "morning" | "afternoon" | "evening";
}
