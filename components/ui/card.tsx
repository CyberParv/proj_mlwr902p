"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
const card = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (<div ref={ref} className={cn(className)} {...props} />));
card.displayName = "card";
export { card };
