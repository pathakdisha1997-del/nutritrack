"use client";

import Link from "next/link";
import { Apple, Droplets, Flame, House, ScrollText } from "lucide-react";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home", icon: House },
  { href: "/foods", label: "Foods", icon: Apple },
  { href: "/planner", label: "Plan", icon: ScrollText },
  { href: "/water", label: "Water", icon: Droplets },
  { href: "/calories", label: "Calories", icon: Flame },
];

export const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur md:hidden">
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className={`flex flex-col items-center gap-1 py-2 text-xs ${
                pathname === href ? "text-saffron" : "text-muted-foreground"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
