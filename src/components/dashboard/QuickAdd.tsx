"use client";

import { Button } from "@/components/ui/Button";

export const QuickAdd = ({
  onAddWater,
  onNavigate,
}: {
  onAddWater: () => void;
  onNavigate: (path: string) => void;
}) => {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
      <h3 className="text-lg font-bold text-ink">Quick Actions</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="secondary" onClick={onAddWater}>
          +250ml Water
        </Button>
        <Button variant="secondary" onClick={() => onNavigate("/calories")}>Log Meal</Button>
        <Button variant="secondary" onClick={() => onNavigate("/planner")}>Refresh Plan</Button>
      </div>
    </div>
  );
};
