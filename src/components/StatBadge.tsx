"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface StatBadgeProps {
  icon: ReactNode;
  value: string | number;
  label: string;
  accentColor?: string;  // e.g. "orange", "yellow", "blue"
  className?: string;
}

const bgMap: Record<string, string> = {
  orange: "bg-orange-500/20 border-orange-500/50",
  yellow: "bg-yellow-500/20 border-yellow-500/50",
  blue: "bg-blue-500/20 border-blue-500/50",
  indigo: "bg-indigo-500/20 border-indigo-500/50",
  red: "bg-red-500/20 border-red-500/50",
  green: "bg-green-500/20 border-green-500/50",
};

const glowMap: Record<string, string> = {
  orange: "bg-orange-500/10",
  yellow: "bg-yellow-500/10",
  blue: "bg-blue-500/10",
  indigo: "bg-indigo-500/10",
  red: "bg-red-500/10",
  green: "bg-green-500/10",
};

export default function StatBadge({
  icon,
  value,
  label,
  accentColor = "indigo",
  className = "",
}: StatBadgeProps) {
  return (
    <motion.div
      whileHover={{ translateY: -5 }}
      className={`bg-slate-800 flex-1 border-2 border-slate-700 rounded-[2rem] p-8 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden ${className}`}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${glowMap[accentColor] || glowMap.indigo} rounded-full blur-[50px] pointer-events-none`} />

      <motion.div
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className={`w-20 h-20 ${bgMap[accentColor] || bgMap.indigo} rounded-[2rem] border flex items-center justify-center mb-4`}
      >
        {icon}
      </motion.div>
      <span className="text-5xl lg:text-6xl font-black text-white">{value}</span>
      <span className="text-slate-400 text-sm font-bold uppercase mt-2 tracking-widest">{label}</span>
    </motion.div>
  );
}
