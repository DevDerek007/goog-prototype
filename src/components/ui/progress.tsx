import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.ComponentProps<"div"> {
  value?: number;
  max?: number;
  variant?: "default" | "health" | "xp" | "enemy";
}

function Progress({ className, value = 0, max = 100, variant = "default", ...props }: ProgressProps) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const variantStyles: Record<string, string> = {
    default: "bg-indigo-500",
    health: percent > 50 ? "bg-green-500" : percent > 25 ? "bg-yellow-500" : "bg-red-500",
    xp: "bg-gradient-to-r from-yellow-500 to-amber-400",
    enemy: "bg-red-500",
  };

  return (
    <div
      className={cn(
        "relative h-3 w-full overflow-hidden rounded-full bg-slate-800 border border-slate-700/50",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "h-full rounded-full transition-all duration-500 ease-out",
          variantStyles[variant]
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export { Progress };
export type { ProgressProps };
