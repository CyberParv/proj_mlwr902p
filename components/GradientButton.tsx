import { cn } from "@/lib/utils";
import * as React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "outline" | "ghost";
}

export default function GradientButton({
  className,
  variant = "solid",
  ...props
}: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300",
        variant === "solid" &&
          "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/30 hover:brightness-110",
        variant === "outline" &&
          "border border-white/20 bg-transparent text-white hover:border-blue-400 hover:text-blue-200",
        variant === "ghost" && "bg-white/5 text-white hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}
