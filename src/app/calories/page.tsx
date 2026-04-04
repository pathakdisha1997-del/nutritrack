"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import toast from "react-hot-toast";

import { AIFeedback } from "@/components/calories/AIFeedback";
import { FoodLogInput } from "@/components/calories/FoodLogInput";
import { Card } from "@/components/ui/Card";
import { useCalorieLog } from "@/hooks/useCalorieLog";
import { useDietPlanner } from "@/hooks/useDietPlanner";
import { parseFoodLog } from "@/lib/foodParser";
import { callGeminiWithRetry } from "@/lib/gemini";

const CalorieBreakdown = dynamic(
  () => import("@/components/calories/CalorieBreakdown").then((module) => module.CalorieBreakdown),
  { ssr: false, loading: () => <div className="h-64 w-full rounded-xl bg-muted" /> },
);

export default function CaloriesPage() {
  const { items, totalCalories, byMeal, addItems, clearToday } = useCalorieLog();
  const { metrics } = useDietPlanner();
  const [feedback, setFeedback] = useState<string>();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (value: string) => {
    if (!value.trim()) {
      toast.error("Enter at least one food item");
      return;
    }

    const parsed = parseFoodLog(value);
    if (!parsed.length) {
      toast.error("No foods recognized. Try simpler names.");
      return;
    }

    addItems(
      parsed.map((entry) => ({
        id: `${Date.now()}-${entry.matchedFood.id}`,
        name: entry.matchedFood.name,
        calories: entry.calories,
        mealTime: entry.mealTime,
      })),
    );

    setLoading(true);
    try {
      const text = await callGeminiWithRetry({
        mode: "meal-feedback",
        prompt: "Give nutritional feedback for this meal log.",
        context: JSON.stringify(parsed),
      });
      setFeedback(text);
    } catch {
      setFeedback("You logged foods successfully. Add a protein-rich item tomorrow for better macro balance.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-black text-ink">Daily Calorie Calculator</h1>

      <Card>
        <FoodLogInput onSubmit={handleSubmit} />
      </Card>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="text-sm text-muted-foreground">Today total</p>
          <p className="mt-2 text-3xl font-black text-ink">{totalCalories} kcal</p>
          <p className="mt-1 text-sm text-muted-foreground">Target: {Math.round(metrics.targetCalories)} kcal</p>
          <button className="mt-4 text-sm font-semibold text-teal" onClick={() => clearToday()}>
            Clear today log
          </button>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                <span>{item.name}</span>
                <span>{item.calories} kcal</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CalorieBreakdown byMeal={byMeal} />
        </Card>
      </section>

      <AIFeedback loading={loading} text={feedback} />
    </div>
  );
}
