"use client";

import { motion } from "framer-motion";

export const NutrientBar = ({ label, value, max = 40 }: { label: string; value: number; max?: number }) => {
  const width = Math.min(100, (value / max) * 100);

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span>{value}g</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${width}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="h-full rounded-full bg-linear-to-r from-saffron to-green"
        />
      </div>
    </div>
  );
};
