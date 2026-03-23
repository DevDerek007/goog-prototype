import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.ComponentProps<"div"> {
  variant?: "default" | "success" | "destructive" | "warning" | "outline" | "glow";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variantStyles: Record<string, string> = {
    default: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    success: "bg-green-500/20 text-green-300 border-green-500/30",
    destructive: "bg-red-500/20 text-red-300 border-red-500/30",
    warning: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    outline: "bg-transparent text-slate-300 border-slate-600",
    glow: "bg-indigo-500/20 text-indigo-200 border-indigo-500/50 shadow-[0_0_12px_rgba(99,102,241,0.3)]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tracking-wide transition-colors",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
export type { BadgeProps };
