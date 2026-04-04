"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { NutrientBar } from "@/components/foods/NutrientBar";
import type { FoodItem } from "@/types/food";

export const FoodCard = ({ food, category }: { food: FoodItem; category: string }) => {
  return (
    <motion.article
      layout
      className="group rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:-translate-y-1"
      whileHover={{ scale: 1.01 }}
      data-cursor="food"
    >
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-ink">{food.name}</h3>
          <p className="text-xs text-muted-foreground">{food.servingSize}</p>
        </div>
        <span className="rounded-full bg-saffron/20 px-2 py-1 text-xs font-semibold text-ink">{food.calories} kcal</span>
      </div>
      <div className="space-y-2">
        <NutrientBar label="Protein" value={food.nutrients.protein} />
        <NutrientBar label="Carbs" value={food.nutrients.carbs} />
        <NutrientBar label="Fat" value={food.nutrients.fat} />
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{food.benefits.join(" • ")}</p>
      <Link href={`/foods/${category}/${food.slug}`} className="mt-4 inline-flex text-sm font-semibold text-teal hover:underline">
        View full details
      </Link>
    </motion.article>
  );
};
