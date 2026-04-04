import { allFoods } from "@/data";
import type { FoodItem, ParsedFoodEntry } from "@/types/food";

const aliases: Record<string, string> = {
  dal: "moong dal",
  "dal rice": "moong dal",
  samosa: "samosa",
  samosas: "samosa",
  "curd rice": "curd",
  tea: "chai",
  roti: "roti",
  egg: "egg",
  eggs: "egg",
  banana: "banana",
};

const quantityRegex = /(\d+(?:\.\d+)?)\s*(x|times)?/;

const mealTimeByHour = (hour: number): ParsedFoodEntry["mealTime"] => {
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
};

const similarityScore = (input: string, food: FoodItem) => {
  const normalizedInput = input.toLowerCase();
  const normalizedName = food.name.toLowerCase();

  if (normalizedName.includes(normalizedInput) || normalizedInput.includes(food.slug)) {
    return 0.95;
  }

  const tokens = normalizedInput.split(/\s+/);
  const hits = tokens.filter((token) => normalizedName.includes(token)).length;
  return hits / Math.max(tokens.length, 1);
};

const resolveFood = (token: string) => {
  const normalized = token.trim().toLowerCase();
  const alias = aliases[normalized];
  const lookup = alias ?? normalized;

  let best: FoodItem | undefined;
  let bestScore = 0;

  for (const food of allFoods) {
    const score = similarityScore(lookup, food);
    if (score > bestScore) {
      best = food;
      bestScore = score;
    }
  }

  return bestScore > 0.42 ? best : undefined;
};

export const parseFoodLog = (input: string): ParsedFoodEntry[] => {
  const hour = new Date().getHours();
  const mealTime = mealTimeByHour(hour);

  return input
    .split(",")
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const quantityMatch = chunk.match(quantityRegex);
      const quantity = quantityMatch ? Number(quantityMatch[1]) : 1;
      const cleaned = chunk.replace(quantityRegex, "").trim();
      const matchedFood = resolveFood(cleaned);

      if (!matchedFood) return undefined;

      return {
        input: chunk,
        matchedFood,
        quantity,
        calories: Math.round(matchedFood.calories * quantity),
        mealTime,
      } satisfies ParsedFoodEntry;
    })
    .filter((entry): entry is ParsedFoodEntry => Boolean(entry));
};
