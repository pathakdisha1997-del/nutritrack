"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard" },
  { href: "/foods", label: "FoodOS" },
  { href: "/planner", label: "Smart Planner" },
  { href: "/water", label: "Water Tracker" },
  { href: "/calories", label: "Calorie Log" },
  { href: "/summarize", label: "AI Summarizer" },
];

export const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-56 shrink-0 flex-col gap-2 rounded-2xl border border-border bg-card p-3 md:flex">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
            pathname === link.href ? "bg-saffron/20 text-ink" : "text-muted-foreground hover:bg-muted"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </aside>
  );
};
