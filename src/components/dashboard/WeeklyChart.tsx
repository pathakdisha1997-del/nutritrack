"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export interface WeeklyPoint {
  day: string;
  calories: number;
  water: number;
}

export const WeeklyChart = ({ data }: { data: WeeklyPoint[] }) => {
  return (
    <div className="h-72 w-full rounded-2xl border border-border bg-card p-4">
      <h3 className="mb-3 text-lg font-bold text-ink">Weekly Trend</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip />
          <Area type="monotone" dataKey="calories" stroke="#ff7a45" fill="#ff7a4530" />
          <Area type="monotone" dataKey="water" stroke="#23b9e0" fill="#23b9e030" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
