import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: "default" | "ghost" | "destructive" | "outline" | "game";
  size?: "default" | "sm" | "lg" | "icon";
}

function Button({ className, variant = "default", size = "default", ...props }: ButtonProps) {
  const variantStyles: Record<string, string> = {
    default: "bg-indigo-600 text-white hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)] border-b-4 border-indigo-800 active:border-b-0 active:translate-y-1",
    ghost: "bg-transparent text-slate-400 hover:bg-slate-800 hover:text-white",
    destructive: "bg-red-600 text-white hover:bg-red-500 border-b-4 border-red-800 active:border-b-0 active:translate-y-1",
    outline: "bg-transparent border-2 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-500 hover:text-white",
    game: "bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-black shadow-[0_0_30px_rgba(99,102,241,0.3)] border-b-[6px] border-indigo-900 active:border-b-0 active:translate-y-[6px]",
  };

  const sizeStyles: Record<string, string> = {
    default: "h-11 px-6 py-2.5 text-sm",
    sm: "h-9 px-4 py-2 text-xs",
    lg: "h-14 px-10 py-4 text-lg",
    icon: "h-10 w-10 p-0",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-bold tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  );
}

export { Button };
export type { ButtonProps };
