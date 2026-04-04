"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export interface WaterPoint {
  day: string;
  ml: number;
}

export const WaterHistoryChart = ({ data }: { data: WaterPoint[] }) => {
  return (
    <div className="h-64 w-full rounded-2xl border border-border bg-card p-4">
      <h3 className="mb-2 text-base font-bold text-ink">Weekly Hydration</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
          <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
          <YAxis stroke="var(--color-muted-foreground)" />
          <Tooltip />
          <Area type="monotone" dataKey="ml" stroke="#2ca5dc" fill="#2ca5dc33" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
