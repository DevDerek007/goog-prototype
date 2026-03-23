"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type GlowColor = "indigo" | "purple" | "blue" | "green" | "yellow" | "red" | "slate";

const glowColorMap: Record<GlowColor, string> = {
  indigo: "hover:border-indigo-500 hover:shadow-[0_10px_30px_-5px_rgba(99,102,241,0.3)]",
  purple: "hover:border-purple-500 hover:shadow-[0_10px_30px_-5px_rgba(139,92,246,0.3)]",
  blue:   "hover:border-blue-500 hover:shadow-[0_10px_30px_-5px_rgba(59,130,246,0.3)]",
  green:  "hover:border-green-500 hover:shadow-[0_10px_30px_-5px_rgba(34,197,94,0.3)]",
  yellow: "hover:border-yellow-500 hover:shadow-[0_10px_30px_-5px_rgba(234,179,8,0.3)]",
  red:    "hover:border-red-500 hover:shadow-[0_10px_30px_-5px_rgba(239,68,68,0.3)]",
  slate:  "hover:border-slate-500",
};

interface GlowCardProps {
  children: ReactNode;
  glowColor?: GlowColor;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export default function GlowCard({
  children,
  glowColor = "indigo",
  className = "",
  onClick,
  disabled = false,
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={!disabled ? { scale: 1.02, translateY: -5 } : {}}
      onClick={!disabled ? onClick : undefined}
      className={`
        bg-slate-800 border-2 border-slate-700/80 rounded-[2rem] transition-all
        overflow-hidden relative shadow-lg
        ${!disabled ? `cursor-pointer ${glowColorMap[glowColor]}` : "opacity-60 pointer-events-none"}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
