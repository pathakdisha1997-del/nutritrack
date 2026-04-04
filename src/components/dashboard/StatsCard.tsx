"use client";

import { motion } from "framer-motion";

interface StatsCardProps {
  title: string;
  value: string;
  hint: string;
  accent?: "saffron" | "teal" | "green";
}

export const StatsCard = ({ title, value, hint, accent = "saffron" }: StatsCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      className={`rounded-2xl border border-border bg-card p-4 shadow-soft ${
        accent === "teal" ? "ring-1 ring-teal/15" : accent === "green" ? "ring-1 ring-green/15" : "ring-1 ring-saffron/15"
      }`}
    >
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{title}</p>
      <p className="mt-2 text-2xl font-black text-ink">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
    </motion.article>
  );
};
