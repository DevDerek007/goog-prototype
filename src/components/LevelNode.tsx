"use client";

import { motion } from "framer-motion";
import type { LevelNode as LevelNodeType } from "@/lib/types";

interface Props {
  node: LevelNodeType;
  onSelect: (id: string) => void;
}

const statusStyles: Record<string, { ring: string; bg: string; glow: string; textColor: string; cursor: string }> = {
  locked:    { ring: "border-slate-700", bg: "bg-slate-800", glow: "", textColor: "text-slate-600", cursor: "cursor-not-allowed" },
  unlocked:  { ring: "border-yellow-500", bg: "bg-slate-800", glow: "shadow-[0_0_20px_rgba(234,179,8,0.4)]", textColor: "text-yellow-300", cursor: "cursor-pointer" },
  active:    { ring: "border-indigo-500 animate-pulse", bg: "bg-indigo-900/30", glow: "shadow-[0_0_25px_rgba(99,102,241,0.5)]", textColor: "text-indigo-300", cursor: "cursor-pointer" },
  completed: { ring: "border-green-500", bg: "bg-green-900/20", glow: "shadow-[0_0_15px_rgba(34,197,94,0.3)]", textColor: "text-green-300", cursor: "cursor-pointer" },
};

export default function LevelNode({ node, onSelect }: Props) {
  const style = statusStyles[node.status] || statusStyles.locked;
  const isClickable = node.status !== "locked";

  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", delay: Math.random() * 0.3 }}
    >
      <motion.button
        onClick={() => isClickable && onSelect(node.id)}
        disabled={!isClickable}
        whileHover={isClickable ? { scale: 1.15, y: -4 } : {}}
        whileTap={isClickable ? { scale: 0.95 } : {}}
        className={`w-16 h-16 lg:w-20 lg:h-20 rounded-full border-4 ${style.ring} ${style.bg} ${style.glow} ${style.cursor} flex items-center justify-center text-3xl lg:text-4xl transition-all relative`}
      >
        {node.status === "locked" ? (
          <span className="text-2xl lg:text-3xl opacity-30">🔒</span>
        ) : node.status === "completed" ? (
          <div className="relative">
            <span>{node.icon}</span>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-slate-900">
              <span className="text-white text-xs font-black">✓</span>
            </div>
          </div>
        ) : (
          <span>{node.icon}</span>
        )}
      </motion.button>

      {/* Label */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={`mt-2 text-xs lg:text-sm font-black ${style.textColor} text-center max-w-[100px] leading-tight`}
      >
        {node.name}
      </motion.span>

      {/* Enemy preview for unlocked/active */}
      {(node.status === "unlocked" || node.status === "active") && (
        <motion.span
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-slate-500 font-medium mt-0.5"
        >
          {node.enemy.icon} {node.enemy.name}
        </motion.span>
      )}
    </motion.div>
  );
}
