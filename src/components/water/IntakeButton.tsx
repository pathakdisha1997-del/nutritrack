"use client";

import { Droplets } from "lucide-react";

import { Button } from "@/components/ui/Button";

export const IntakeButton = ({ amount, onAdd }: { amount: number; onAdd: (amount: number) => void }) => {
  return (
    <Button variant="secondary" onClick={() => onAdd(amount)} className="gap-2">
      <Droplets size={16} />
      Add {amount}ml
    </Button>
  );
};
