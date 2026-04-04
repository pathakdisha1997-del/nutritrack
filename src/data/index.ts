import { beverages } from "@/data/beverages";
import { categories } from "@/data/categories";
import { dairy } from "@/data/dairy";
import { expandedFoods } from "@/data/expanded";
import { fruits } from "@/data/fruits";
import { grains } from "@/data/grains";
import { legumes } from "@/data/legumes";
import { nuts } from "@/data/nuts";
import { proteins } from "@/data/proteins";
import { vegetables } from "@/data/vegetables";
import type { FoodCategorySlug, FoodItem } from "@/types/food";

export const foodByCategory = {
  fruits: [...fruits, ...expandedFoods.fruits],
  vegetables: [...vegetables, ...expandedFoods.vegetables],
  grains: [...grains, ...expandedFoods.grains],
  dairy: [...dairy, ...expandedFoods.dairy],
  nuts: [...nuts, ...expandedFoods.nuts],
  proteins: [...proteins, ...expandedFoods.proteins],
  legumes: [...legumes, ...expandedFoods.legumes],
  beverages: [...beverages, ...expandedFoods.beverages],
};

export const allFoods: FoodItem[] = Object.values(foodByCategory).flat();

export const getCategoryBySlug = (slug: string) =>
  categories.find((category) => category.id === slug);

export const getFoodsByCategory = (category: FoodCategorySlug) => foodByCategory[category] ?? [];

export const getFoodBySlug = (category: FoodCategorySlug, foodSlug: string) =>
  getFoodsByCategory(category).find((food) => food.slug === foodSlug);

export { categories };
