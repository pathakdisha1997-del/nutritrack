export const StreakBadge = ({ streak }: { streak: number }) => (
  <div className="inline-flex items-center gap-2 rounded-full bg-green/15 px-3 py-1 text-sm font-bold text-green">
    🔥 {streak} day streak
  </div>
);
