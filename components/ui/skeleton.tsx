"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
const skeleton = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (<div ref={ref} className={cn(className)} {...props} />));
skeleton.displayName = "skeleton";
export { skeleton };
