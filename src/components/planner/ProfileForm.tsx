"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { calculateWaterGoalMl } from "@/lib/calculations";
import type { PlannerFormInput } from "@/types/planner";

const schema = z.object({
  age: z.number().min(12).max(90),
  gender: z.enum(["male", "female", "other"]),
  weightKg: z.number().min(30).max(250),
  heightCm: z.number().min(120).max(220),
  activityLevel: z.enum(["sedentary", "light", "moderate", "active", "very-active"]),
  goal: z.enum(["lose-weight", "gain-weight", "maintain-weight", "build-muscle", "improve-stamina"]),
  dietPreference: z.enum(["vegan", "vegetarian", "non-vegetarian"]),
  duration: z.enum(["daily", "weekly"]),
  waterGoalMl: z.number().min(1000).max(7000),
});

export const ProfileForm = ({
  defaultValues,
  onGenerate,
}: {
  defaultValues: PlannerFormInput;
  onGenerate: (values: PlannerFormInput) => void;
}) => {
  const form = useForm<PlannerFormInput>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <Card as="section">
      <h2 className="text-lg font-bold text-ink">Profile & Goal</h2>
      <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={form.handleSubmit(onGenerate)}>
        <label className="text-sm">
          Age
          <input
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2"
            type="number"
            {...form.register("age", { valueAsNumber: true })}
          />
        </label>
        <label className="text-sm">
          Gender
          <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" {...form.register("gender")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="text-sm">
          Weight (kg)
          <input
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2"
            type="number"
            {...form.register("weightKg", { valueAsNumber: true })}
          />
        </label>
        <label className="text-sm">
          Height (cm)
          <input
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2"
            type="number"
            {...form.register("heightCm", { valueAsNumber: true })}
          />
        </label>
        <label className="text-sm">
          Activity
          <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" {...form.register("activityLevel")}>
            <option value="sedentary">Sedentary</option>
            <option value="light">Light</option>
            <option value="moderate">Moderate</option>
            <option value="active">Active</option>
            <option value="very-active">Very active</option>
          </select>
        </label>
        <label className="text-sm">
          Goal
          <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" {...form.register("goal")}>
            <option value="lose-weight">Lose Weight</option>
            <option value="gain-weight">Gain Weight</option>
            <option value="maintain-weight">Maintain Weight</option>
            <option value="build-muscle">Build Muscle</option>
            <option value="improve-stamina">Improve Stamina</option>
          </select>
        </label>
        <label className="text-sm">
          Diet Type
          <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" {...form.register("dietPreference")}>
            <option value="vegan">Vegan</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="non-vegetarian">Non-veg</option>
          </select>
        </label>
        <label className="text-sm">
          Plan Duration
          <select className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" {...form.register("duration")}>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </label>
        <label className="text-sm">
          Water Goal (ml)
          <input
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2"
            type="number"
            {...form.register("waterGoalMl", { valueAsNumber: true })}
          />
        </label>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              const weight = form.getValues("weightKg");
              form.setValue("waterGoalMl", calculateWaterGoalMl(weight));
            }}
          >
            Auto-calc Water Goal
          </Button>
          <Button type="submit">Generate Plan</Button>
        </div>
      </form>
    </Card>
  );
};
