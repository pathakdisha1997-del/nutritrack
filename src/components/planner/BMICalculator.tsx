import { Card } from "@/components/ui/Card";
import type { UserMetrics } from "@/types/user";

const bmiLabel = (bmi: number) => {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
};

export const BMICalculator = ({ metrics }: { metrics: UserMetrics }) => {
  return (
    <Card>
      <h3 className="text-lg font-bold text-ink">Body Metrics</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border p-3">
          <p className="text-xs text-muted-foreground">BMI</p>
          <p className="text-xl font-bold text-ink">{metrics.bmi.toFixed(1)}</p>
          <p className="text-xs text-teal">{bmiLabel(metrics.bmi)}</p>
        </div>
        <div className="rounded-xl border border-border p-3">
          <p className="text-xs text-muted-foreground">BMR</p>
          <p className="text-xl font-bold text-ink">{Math.round(metrics.bmr)} kcal</p>
        </div>
        <div className="rounded-xl border border-border p-3">
          <p className="text-xs text-muted-foreground">TDEE</p>
          <p className="text-xl font-bold text-ink">{Math.round(metrics.tdee)} kcal</p>
        </div>
        <div className="rounded-xl border border-border p-3">
          <p className="text-xs text-muted-foreground">Target</p>
          <p className="text-xl font-bold text-ink">{Math.round(metrics.targetCalories)} kcal</p>
        </div>
      </div>
    </Card>
  );
};
