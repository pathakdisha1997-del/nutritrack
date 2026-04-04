import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

export const PlanSummaryAI = ({ text, loading }: { text?: string; loading: boolean }) => {
  return (
    <Card>
      <h3 className="text-lg font-bold text-ink">AI Plan Summary</h3>
      {loading ? (
        <div className="mt-3 space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-11/12" />
          <Skeleton className="h-3 w-10/12" />
        </div>
      ) : (
        <p className="mt-3 whitespace-pre-line text-sm text-muted-foreground">
          {text ?? "No AI summary yet. Generate a plan to receive tailored insights."}
        </p>
      )}
    </Card>
  );
};
