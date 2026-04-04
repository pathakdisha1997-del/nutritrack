import type { FoodItem } from "@/types/food";

export const nuts: FoodItem[] = [
  {
    id: "nut-almond",
    slug: "almond",
    name: "Almonds",
    category: "nuts",
    calories: 579,
    servingSize: "100g",
    nutrients: {
      protein: 21.2,
      carbs: 21.7,
      fat: 49.9,
      fiber: 12.5,
      vitamins: ["Vitamin E"],
      minerals: ["Magnesium", "Calcium"],
    },
    benefits: ["Healthy fats and vitamin E", "Supports satiety"],
    tips: ["Keep serving to 15-20g for weight loss"],
  },
  {
    id: "nut-walnut",
    slug: "walnut",
    name: "Walnuts",
    category: "nuts",
    calories: 654,
    servingSize: "100g",
    nutrients: {
      protein: 15.2,
      carbs: 13.7,
      fat: 65.2,
      fiber: 6.7,
      vitamins: ["Vitamin B6"],
      minerals: ["Copper", "Manganese"],
    },
    benefits: ["Omega-3 rich", "Brain-health friendly"],
    tips: ["Add 2-3 halves to breakfast"],
  },
];
