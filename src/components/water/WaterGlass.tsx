"use client";

import { motion } from "framer-motion";

export const WaterGlass = ({ progress }: { progress: number }) => {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div className="relative mx-auto h-56 w-36 overflow-hidden rounded-b-3xl rounded-t-xl border-4 border-blue-300/70 bg-blue-50/40 dark:bg-blue-950/30">
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: `${clamped}%` }}
        transition={{ duration: 0.5 }}
        className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-blue-500 to-cyan-300"
      />
      <div className="absolute inset-0 grid place-items-center text-sm font-bold text-ink">{Math.round(clamped)}%</div>
    </div>
  );
};
