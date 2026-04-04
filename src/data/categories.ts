import type { FoodCategory } from "@/types/food";

export const categories: FoodCategory[] = [
  {
    id: "fruits",
    title: "Fruits",
    description: "Fresh energy, fiber, and vitamins for daily immunity and digestion.",
    accent: "#FF8A65",
    emoji: "🍎",
  },
  {
    id: "vegetables",
    title: "Vegetables",
    description: "Micronutrient-rich foods that support long-term wellness.",
    accent: "#4CAF50",
    emoji: "🥬",
  },
  {
    id: "grains",
    title: "Grains & Cereals",
    description: "Steady carbohydrates for sustainable energy.",
    accent: "#F9A825",
    emoji: "🌾",
  },
  {
    id: "dairy",
    title: "Dairy",
    description: "Calcium and protein-focused staples.",
    accent: "#90CAF9",
    emoji: "🥛",
  },
  {
    id: "nuts",
    title: "Nuts & Seeds",
    description: "Healthy fats, minerals, and protein boosts.",
    accent: "#8D6E63",
    emoji: "🥜",
  },
  {
    id: "proteins",
    title: "Proteins",
    description: "Core muscle support foods for all fitness levels.",
    accent: "#EF5350",
    emoji: "🍗",
  },
  {
    id: "legumes",
    title: "Legumes",
    description: "Plant-based proteins and fiber-heavy staples.",
    accent: "#7E57C2",
    emoji: "🫘",
  },
  {
    id: "beverages",
    title: "Beverages",
    description: "Daily drinks and hydration companions.",
    accent: "#26C6DA",
    emoji: "☕",
  },
];
