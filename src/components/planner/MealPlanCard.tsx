import { Card } from "@/components/ui/Card";
import type { DailyPlan } from "@/types/planner";

const mealTotal = (entries: DailyPlan["breakfast"]) => entries.reduce((sum, item) => sum + item.calories, 0);

const mealSections = (day: DailyPlan) => [
  { title: "Breakfast", items: day.breakfast },
  { title: "Lunch", items: day.lunch },
  { title: "Snack", items: day.snack },
  { title: "Dinner", items: day.dinner },
] as const;

export const MealPlanCard = ({ day }: { day: DailyPlan }) => {
  return (
    <Card>
      <h3 className="text-lg font-bold text-ink">{day.day}</h3>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {mealSections(day).map(({ title, items }) => (
          <div key={title} className="rounded-xl border border-border p-3">
            <p className="font-semibold text-ink">{title}</p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {items.map((item, index) => (
                <li key={`${title}-${index}`}>{item.name}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs font-semibold text-teal">{mealTotal(items)} kcal</p>
          </div>
        ))}
      </div>
    </Card>
  );
};
