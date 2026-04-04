import { clsx, type ClassValue } from "clsx";

export const cn = (...inputs: ClassValue[]) => clsx(inputs);

export const getDateKey = (date = new Date()) => date.toISOString().slice(0, 10);

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const round = (value: number, precision = 1) => {
  const factor = 10 ** precision;
  return Math.round(value * factor) / factor;
};

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
