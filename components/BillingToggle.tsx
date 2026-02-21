"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface Props {
  value?: "monthly" | "annual";
  discountLabel?: string;
  onChange?: (value: "monthly" | "annual") => void;
}

export default function BillingToggle({
  value = "monthly",
  discountLabel = "Save 20%",
  onChange,
}: Props) {
  const [internal, setInternal] = useState<"monthly" | "annual">(value);

  const activeValue = onChange ? value : internal;

  const handleToggle = () => {
    const next = activeValue === "monthly" ? "annual" : "monthly";
    if (onChange) {
      onChange(next);
    } else {
      setInternal(next);
    }
  };

  return (
    <button
      onClick={handleToggle}
      className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
    >
      <span className={cn(activeValue === "monthly" ? "text-white" : "text-white/50")}>
        Monthly
      </span>
      <span className="relative h-5 w-10 rounded-full bg-black/40">
        <span
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition",
            activeValue === "monthly" ? "left-0.5" : "left-5"
          )}
        />
      </span>
      <span className={cn(activeValue === "annual" ? "text-white" : "text-white/50")}>
        Annual
      </span>
      <Badge className="bg-blue-500/20 text-blue-300">{discountLabel}</Badge>
    </button>
  );
}
