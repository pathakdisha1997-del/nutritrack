"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const CalorieBreakdown = ({
  byMeal,
}: {
  byMeal: { morning: number; afternoon: number; evening: number };
}) => {
  const data = [
    { name: "Morning", calories: byMeal.morning },
    { name: "Afternoon", calories: byMeal.afternoon },
    { name: "Evening", calories: byMeal.evening },
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip />
          <Bar dataKey="calories" fill="url(#calorieGradient)" radius={[8, 8, 0, 0]} />
          <defs>
            <linearGradient id="calorieGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff8f50" />
              <stop offset="100%" stopColor="#ff5c38" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
