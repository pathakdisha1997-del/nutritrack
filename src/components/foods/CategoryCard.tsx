"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import type { FoodCategory } from "@/types/food";

export const CategoryCard = ({ category, index }: { category: FoodCategory; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
    >
      <Link
        href={`/foods/${category.id}`}
        className="group block rounded-2xl border border-border bg-card p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-xl"
        data-cursor="food"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-3xl">{category.emoji}</span>
          <span className="rounded-full px-2 py-1 text-xs font-bold" style={{ backgroundColor: `${category.accent}2B` }}>
            Explore
          </span>
        </div>
        <h3 className="text-lg font-bold text-ink">{category.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
      </Link>
    </motion.div>
  );
};
