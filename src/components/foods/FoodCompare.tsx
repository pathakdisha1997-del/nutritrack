import { Card } from "@/components/ui/Card";
import type { FoodItem } from "@/types/food";

export const FoodCompare = ({ selected }: { selected: FoodItem[] }) => {
  if (selected.length < 2) {
    return (
      <Card className="text-sm text-muted-foreground">
        Pick two foods using the compare checkbox to see side-by-side nutrition.
      </Card>
    );
  }

  const [a, b] = selected;

  return (
    <Card>
      <h3 className="text-lg font-bold text-ink">Quick Compare</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {[a, b].map((food) => (
          <div key={food.id} className="rounded-xl border border-border p-3">
            <p className="font-semibold text-ink">{food.name}</p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li>Calories: {food.calories} kcal</li>
              <li>Protein: {food.nutrients.protein}g</li>
              <li>Carbs: {food.nutrients.carbs}g</li>
              <li>Fat: {food.nutrients.fat}g</li>
              <li>Fiber: {food.nutrients.fiber}g</li>
            </ul>
          </div>
        ))}
      </div>
    </Card>
  );
};
