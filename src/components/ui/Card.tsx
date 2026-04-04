import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const Card = ({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
}) => {
  const Component = as;

  return (
    <Component
      className={cn(
        "rounded-2xl border border-border bg-card/95 p-5 shadow-soft backdrop-blur",
        className,
      )}
    >
      {children}
    </Component>
  );
};
