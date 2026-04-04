"use client";

import { useEffect, useMemo, useState } from "react";

export const useCountUp = (target: number, duration = 800) => {
  const [value, setValue] = useState(0);

  const finalTarget = useMemo(() => Math.max(0, target), [target]);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;

    const tick = (timestamp: number) => {
      const progress = Math.min((timestamp - start) / duration, 1);
      setValue(Math.round(finalTarget * progress));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, finalTarget]);

  return value;
};
