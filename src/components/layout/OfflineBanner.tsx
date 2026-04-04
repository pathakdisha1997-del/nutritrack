"use client";

import { WifiOff } from "lucide-react";
import { useEffect, useState } from "react";

export const OfflineBanner = () => {
  const [isOnline, setOnline] = useState(() => (typeof navigator !== "undefined" ? navigator.onLine : true));

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-amber-300 bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-900 dark:text-amber-100">
      <WifiOff size={16} />
      You are offline. Local tracking is still available.
    </div>
  );
};
