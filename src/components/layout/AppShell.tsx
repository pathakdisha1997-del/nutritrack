"use client";

import { BottomNav } from "@/components/layout/BottomNav";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { MotionMain } from "@/components/layout/MotionMain";
import { Navbar } from "@/components/layout/Navbar";
import { OfflineBanner } from "@/components/layout/OfflineBanner";
import { Sidebar } from "@/components/layout/Sidebar";
import { PWARegister } from "@/components/PWARegister";

export const AppShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <OfflineBanner />
      <CustomCursor />
      <div className="mx-auto flex w-full max-w-full flex-1 gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <Sidebar />
        <MotionMain>{children}</MotionMain>
      </div>
      <BottomNav />
      <PWARegister />
    </>
  );
};
