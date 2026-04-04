"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";

declare global {
  interface WindowEventMap {
    beforeinstallprompt: Event;
  }
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export const PWARegister = () => {
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
      // Silent failure keeps app functional even when service worker registration is blocked.
    });

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!installPrompt) return null;

  return (
    <div className="fixed bottom-20 right-4 z-50 max-w-xs rounded-2xl border border-border bg-card p-4 shadow-xl md:bottom-6">
      <p className="text-sm font-semibold text-ink">Install NutriTrack for a native app experience.</p>
      <Button
        className="mt-3"
        onClick={async () => {
          await installPrompt.prompt();
          await installPrompt.userChoice;
          setInstallPrompt(null);
        }}
      >
        Add to Home Screen
      </Button>
    </div>
  );
};
