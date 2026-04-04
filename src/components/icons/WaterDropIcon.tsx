"use client";

import { motion } from "framer-motion";

export const WaterDropIcon = ({ active = false }: { active?: boolean }) => (
  <svg viewBox="0 0 100 100" className="h-9 w-9" fill="none" aria-hidden>
    <motion.path
      d="M50 8C50 8 22 42 22 60a28 28 0 1 0 56 0C78 42 50 8 50 8z"
      stroke="url(#dropStroke)"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: active ? 1 : 0.7 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    />
    <defs>
      <linearGradient id="dropStroke" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#21c7f3" />
        <stop offset="100%" stopColor="#2d74ff" />
      </linearGradient>
    </defs>
  </svg>
);
