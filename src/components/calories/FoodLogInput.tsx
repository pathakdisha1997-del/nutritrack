"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";

export const FoodLogInput = ({ onSubmit }: { onSubmit: (value: string) => void }) => {
  const [value, setValue] = useState("");

  return (
    <div className="space-y-3">
      <textarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="e.g. banana, dal rice, 2 samosas, chai"
        className="min-h-28 w-full rounded-xl border border-border bg-background px-3 py-3 text-sm outline-none transition focus:border-saffron"
      />
      <div className="flex gap-2">
        <Button
          onClick={() => {
            onSubmit(value);
            setValue("");
          }}
        >
          Parse & Add
        </Button>
      </div>
    </div>
  );
};
