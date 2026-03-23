"use client";

import { motion } from "framer-motion";

type BarColor = "red" | "blue" | "indigo" | "green" | "purple" | "slate";

const gradientMap: Record<BarColor, string> = {
  red: "bg-gradient-to-r from-red-500 to-red-600",
  blue: "bg-gradient-to-r from-blue-400 to-blue-500",
  indigo: "bg-gradient-to-r from-indigo-400 to-indigo-600",
  green: "bg-gradient-to-r from-green-400 to-green-500",
  purple: "bg-gradient-to-r from-purple-400 to-purple-600",
  slate: "bg-slate-600",
};

const labelColorMap: Record<BarColor, string> = {
  red: "text-red-500",
  blue: "text-blue-400",
  indigo: "text-indigo-400",
  green: "text-green-400",
  purple: "text-purple-400",
  slate: "text-slate-500",
};

interface ProgressBarProps {
  value: number;       // 0-100
  label?: string;
  color?: BarColor;
  showValue?: boolean;
  height?: string;     // e.g. "h-2", "h-4"
  reverse?: boolean;   // For boss HP (fills from right)
  className?: string;
}

export default function ProgressBar({
  value,
  label,
  color = "blue",
  showValue = true,
  height = "h-4",
  reverse = false,
  className = "",
}: ProgressBarProps) {
  return (
    <div className={className}>
      {(label || showValue) && (
        <div className="flex justify-between items-end mb-2">
          {label && (
            <span className={`text-sm font-black uppercase ${labelColorMap[color]} tracking-widest`}>
              {label}
            </span>
          )}
          {showValue && (
            <span className="text-white font-bold text-sm">{Math.round(value)}%</span>
          )}
        </div>
      )}
      <div className={`w-full ${height} bg-slate-900 rounded-full border-2 border-slate-700 overflow-hidden relative shadow-inner`}>
        <motion.div
          className={`absolute top-0 ${reverse ? "right-0" : "left-0"} h-full ${gradientMap[color]} shadow-[inset_0_-2px_0_rgba(0,0,0,0.3)] rounded-full`}
          initial={{ width: reverse ? "100%" : "0%" }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, type: "spring" }}
        />
      </div>
    </div>
  );
}
