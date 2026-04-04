"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(pointer:fine)").matches : false,
  );
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState<"default" | "button" | "food" | "text">("default");

  useEffect(() => {
    const media = window.matchMedia("(pointer:fine)");
    const onMediaChange = (event: MediaQueryListEvent) => setEnabled(event.matches);
    media.addEventListener("change", onMediaChange);

    const onMove = (event: MouseEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
      const target = event.target as HTMLElement | null;
      const cursorType = target?.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (cursorType === "button" || cursorType === "food" || cursorType === "text") {
        setMode(cursorType);
      } else {
        setMode("default");
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      media.removeEventListener("change", onMediaChange);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  if (!enabled) return null;

  const size = mode === "button" ? 42 : mode === "food" ? 48 : mode === "text" ? 20 : 24;

  return (
    <motion.div
      className="pointer-events-none fixed z-100 hidden items-center justify-center rounded-full border border-saffron/50 bg-saffron/20 text-lg backdrop-blur md:flex"
      animate={{
        x: position.x - size / 2,
        y: position.y - size / 2,
        width: size,
        height: size,
      }}
      transition={{ type: "spring", stiffness: 550, damping: 38, mass: 0.22 }}
    >
      {mode === "food" ? "🍎" : null}
      {mode === "text" ? "|" : null}
    </motion.div>
  );
};
