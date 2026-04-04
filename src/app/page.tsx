"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";

import { QuickAdd } from "@/components/dashboard/QuickAdd";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useCalorieLog } from "@/hooks/useCalorieLog";
import { useDietPlanner } from "@/hooks/useDietPlanner";
import { useWaterTracker } from "@/hooks/useWaterTracker";

const WeeklyChart = dynamic(
  () => import("@/components/dashboard/WeeklyChart").then((module) => module.WeeklyChart),
  { ssr: false, loading: () => <div className="h-72 w-full rounded-2xl bg-muted" /> },
);

export default function DashboardPage() {
  const router = useRouter();
  const { totalCalories } = useCalorieLog();
  const { todayMl, goalMl, addIntake } = useWaterTracker();
  const { metrics, latestPlan } = useDietPlanner();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const quote =
    [
      "Small nutrition wins today become major health gains in a year.",
      "Consistency beats intensity when building healthy habits.",
      "Fuel your body with intent, and energy will follow.",
    ][new Date().getDate() % 3];

  const calorieProgress = Math.min(100, (totalCalories / Math.max(metrics.targetCalories, 1)) * 100);
  const waterProgress = Math.min(100, (todayMl / Math.max(goalMl, 1)) * 100);

  const weekly = [
    { day: "Mon", calories: 1500, water: 1800 },
    { day: "Tue", calories: 1640, water: 2100 },
    { day: "Wed", calories: 1710, water: 2300 },
    { day: "Thu", calories: 1420, water: 1950 },
    { day: "Fri", calories: 1620, water: 2250 },
    { day: "Sat", calories: 1750, water: 2050 },
    { day: "Sun", calories: totalCalories, water: todayMl },
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-border bg-[linear-gradient(130deg,#fef3d8_0%,#f3fbff_45%,#ebf9f0_100%)] p-6 dark:bg-[linear-gradient(130deg,#2a2115_0%,#112028_45%,#13291f_100%)]">
        <p className="text-sm font-semibold text-teal">Eat Smart. Live Better.</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">{greeting}, welcome back to NutriTrack</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Stay consistent today with calorie balance, hydration goals, and your personalized meal plan.
        </p>
        <p className="mt-3 text-sm italic text-muted-foreground">{quote}</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Target Calories" value={`${Math.round(metrics.targetCalories)} kcal`} hint="Daily goal" />
        <StatsCard title="Consumed" value={`${totalCalories} kcal`} hint="From today meals" accent="teal" />
        <StatsCard title="Water Intake" value={`${todayMl} ml`} hint={`Goal: ${goalMl} ml`} accent="green" />
        <StatsCard title="BMI" value={metrics.bmi.toFixed(1)} hint="Auto computed" />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="flex flex-col items-center gap-3">
          <p className="text-sm font-semibold text-ink">Calorie Progress</p>
          <ProgressRing value={calorieProgress} label="of target" />
        </Card>
        <Card className="flex flex-col items-center gap-3">
          <p className="text-sm font-semibold text-ink">Water Progress</p>
          <ProgressRing value={waterProgress} label="hydration" />
        </Card>
        <QuickAdd onAddWater={() => addIntake(250)} onNavigate={(path) => router.push(path)} />
      </section>

      <WeeklyChart data={weekly} />

      <Card>
        <h2 className="text-lg font-bold text-ink">Current Diet Plan</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {latestPlan
            ? `Last generated on ${new Date(latestPlan.createdAt).toLocaleString()}. ${latestPlan.days.length} day(s) ready.`
            : "No active plan yet. Generate your first plan in Smart Planner."}
        </p>
      </Card>
    </div>
  );
}
