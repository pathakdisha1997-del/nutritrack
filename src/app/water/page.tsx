"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import toast from "react-hot-toast";

import { WaterDropIcon } from "@/components/icons/WaterDropIcon";
import { IntakeButton } from "@/components/water/IntakeButton";
import { StreakBadge } from "@/components/water/StreakBadge";
import { WaterGlass } from "@/components/water/WaterGlass";
import { Card } from "@/components/ui/Card";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useWaterTracker } from "@/hooks/useWaterTracker";

const WaterHistoryChart = dynamic(
  () => import("@/components/water/WaterHistoryChart").then((module) => module.WaterHistoryChart),
  { ssr: false, loading: () => <div className="h-64 w-full rounded-2xl bg-muted" /> },
);

export default function WaterPage() {
  const { goalMl, setGoalMl, todayMl, progress, addIntake, streak, history } = useWaterTracker();
  const [remindersEnabled, setRemindersEnabled] = useState(false);

  const hydrationData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      ml: history.find((entry) => entry.date === key)?.totalMl ?? 0,
    };
  });

  useEffect(() => {
    if (progress >= 100) {
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.75 } });
      toast.success("Hydration goal completed for today!");
    }
  }, [progress]);

  useEffect(() => {
    if (!remindersEnabled) return;

    const id = window.setInterval(() => {
      if (Notification.permission === "granted") {
        new Notification("NutriTrack hydration reminder", {
          body: "Take a water break and log your intake.",
        });
      }
    }, 1000 * 60 * 90);

    return () => window.clearInterval(id);
  }, [remindersEnabled]);

  const add = (amount: number) => {
    addIntake(amount);
    toast.success(`Logged ${amount}ml`);
  };

  return (
    <div className="space-y-5">
      <h1 className="text-3xl font-black text-ink">Water Intake Tracker</h1>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="flex flex-col items-center gap-4">
          <WaterDropIcon active={progress > 0} />
          <WaterGlass progress={progress} />
          <StreakBadge streak={streak} />
        </Card>

        <Card className="space-y-4">
          <ProgressRing value={progress} label={`${todayMl} / ${goalMl} ml`} />
          <label className="block text-sm">
            Daily Goal (ml)
            <input
              type="number"
              value={goalMl}
              onChange={(event) => setGoalMl(Number(event.target.value))}
              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {[150, 250, 500].map((amount) => (
              <IntakeButton key={amount} amount={amount} onAdd={add} />
            ))}
          </div>
          <button
            type="button"
            className="rounded-lg border border-border bg-muted px-3 py-2 text-sm font-semibold"
            onClick={async () => {
              if (Notification.permission !== "granted") {
                const result = await Notification.requestPermission();
                setRemindersEnabled(result === "granted");
                return;
              }
              setRemindersEnabled((prev) => !prev);
            }}
          >
            {remindersEnabled ? "Disable" : "Enable"} Hydration Reminders
          </button>
        </Card>
      </section>

      <WaterHistoryChart data={hydrationData} />
    </div>
  );
}
