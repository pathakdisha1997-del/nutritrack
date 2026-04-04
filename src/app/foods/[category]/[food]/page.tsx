import { notFound } from "next/navigation";

import { NutrientBar } from "@/components/foods/NutrientBar";
import { Card } from "@/components/ui/Card";
import { getFoodBySlug } from "@/data";
import type { FoodCategorySlug } from "@/types/food";

export default async function FoodDetailPage({
  params,
}: {
  params: Promise<{ category: string; food: string }>;
}) {
  const { category: rawCategory, food: foodSlug } = await params;
  const category = rawCategory as FoodCategorySlug;
  const food = getFoodBySlug(category, foodSlug);

  if (!food) notFound();

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <Card>
        <h1 className="text-3xl font-black text-ink">{food.name}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{food.servingSize}</p>
        <div className="mt-4 inline-flex rounded-full bg-saffron/20 px-3 py-1 text-sm font-semibold text-ink">
          {food.calories} kcal
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-bold text-ink">Macronutrients</h2>
        <div className="mt-4 space-y-3">
          <NutrientBar label="Protein" value={food.nutrients.protein} />
          <NutrientBar label="Carbohydrates" value={food.nutrients.carbs} />
          <NutrientBar label="Fat" value={food.nutrients.fat} />
          <NutrientBar label="Fiber" value={food.nutrients.fiber} />
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-bold text-ink">Micronutrients</h2>
        <p className="mt-3 text-sm text-muted-foreground">Vitamins: {food.nutrients.vitamins.join(", ")}</p>
        <p className="mt-2 text-sm text-muted-foreground">Minerals: {food.nutrients.minerals.join(", ")}</p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold text-ink">Health Benefits</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {food.benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="text-xl font-bold text-ink">Usage Tips</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {food.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
