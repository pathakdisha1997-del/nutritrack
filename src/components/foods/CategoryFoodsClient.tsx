"use client";

import { useMemo, useState } from "react";

import { FoodCard } from "@/components/foods/FoodCard";
import { FoodCompare } from "@/components/foods/FoodCompare";
import { Card } from "@/components/ui/Card";
import type { FoodCategory, FoodItem } from "@/types/food";

export const CategoryFoodsClient = ({
  category,
  foods,
}: {
  category: FoodCategory;
  foods: FoodItem[];
}) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return foods.filter((food) => `${food.name} ${food.benefits.join(" ")}`.toLowerCase().includes(query.toLowerCase()));
  }, [foods, query]);

  const comparedFoods = foods.filter((food) => selected.includes(food.id));

  return (
    <div className="space-y-5">
      <section>
        <h1 className="text-3xl font-black text-ink">{category.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
      </section>

      <Card>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search foods or benefits"
            className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-teal sm:max-w-sm"
          />
          <p className="text-xs text-muted-foreground">Select up to 2 foods for compare.</p>
        </div>
      </Card>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((food) => {
          const checked = selected.includes(food.id);
          return (
            <div key={food.id} className="space-y-2">
              <label className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => {
                    if (event.target.checked) {
                      setSelected((prev) => [...prev, food.id].slice(-2));
                    } else {
                      setSelected((prev) => prev.filter((entry) => entry !== food.id));
                    }
                  }}
                />
                Compare this food
              </label>
              <FoodCard food={food} category={category.id} />
            </div>
          );
        })}
      </section>

      <FoodCompare selected={comparedFoods} />
    </div>
  );
};
