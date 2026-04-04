import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";

export const AIFeedback = ({ text, loading }: { text?: string; loading: boolean }) => {
  return (
    <Card>
      <h3 className="text-lg font-bold text-ink">AI Meal Feedback</h3>
      {loading ? (
        <div className="mt-3 space-y-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-10/12" />
          <Skeleton className="h-3 w-8/12" />
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">{text ?? "Add foods to generate AI feedback."}</p>
      )}
    </Card>
  );
};
