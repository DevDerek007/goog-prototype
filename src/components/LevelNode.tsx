"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { LevelNode as LevelNodeType } from "@/lib/types";

interface Props {
  node: LevelNodeType;
  onSelect: (id: string) => void;
}

const statusStyles: Record<string, { ring: string; bg: string; glow: string; textColor: string; cursor: string }> = {
  locked:    { ring: "border-surface-overlay", bg: "bg-surface-raised", glow: "", textColor: "text-slate-600", cursor: "cursor-not-allowed" },
  unlocked:  { ring: "border-yellow-400", bg: "bg-slate-900", glow: "shadow-[0_0_20px_rgba(250,204,21,0.5)]", textColor: "text-yellow-300", cursor: "cursor-pointer" },
  active:    { ring: "border-cyan-400 aura-pulse", bg: "bg-indigo-950/60", glow: "shadow-[0_0_30px_rgba(6,182,212,0.6)]", textColor: "text-cyan-300", cursor: "cursor-pointer" },
  completed: { ring: "border-indigo-500", bg: "bg-indigo-900/40", glow: "shadow-[0_0_15px_rgba(79,70,229,0.4)]", textColor: "text-indigo-300", cursor: "cursor-pointer" },
};

export default function LevelNode({ node, onSelect }: Props) {
  const style = statusStyles[node.status] || statusStyles.locked;
  const isClickable = node.status !== "locked";

  const [renderDelay] = useState(() => Math.random() * 0.3);

  return (
    <motion.div
      className="absolute flex flex-col items-center"
      style={{ left: `${node.x}%`, top: `${node.y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", delay: renderDelay }}
    >
      <div className="relative">
        {/* Radar ping behind active node */}
        {node.status === "active" && (
          <div className="absolute inset-0 rounded-full bg-cyan-400 opacity-20 animate-ping shadow-[0_0_40px_rgba(6,182,212,1)]" style={{ transform: "scale(1.5)" }} />
        )}

        <motion.button
          onClick={() => isClickable && onSelect(node.id)}
          disabled={!isClickable}
          whileHover={isClickable ? { scale: 1.15, y: -4 } : {}}
          whileTap={isClickable ? { scale: 0.95 } : {}}
          className={`w-16 h-16 lg:w-20 lg:h-20 rounded-full border-[3px] lg:border-4 ${style.ring} ${style.bg} ${style.glow} ${style.cursor} flex items-center justify-center text-3xl lg:text-4xl transition-all relative z-10 backdrop-blur-md`}
        >
          {node.status === "locked" ? (
            <span className="text-2xl lg:text-3xl opacity-30 drop-shadow-md">🔒</span>
          ) : node.status === "completed" ? (
            <div className="relative">
              <span className="drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">{node.icon}</span>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center border-2 border-surface-base shadow-[0_0_10px_rgba(6,182,212,0.8)]">
                <span className="text-white text-[10px] font-black">✓</span>
              </div>
            </div>
          ) : (
            <span className="drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]">{node.icon}</span>
          )}
        </motion.button>
      </div>

      {/* Label */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className={`mt-3 text-xs lg:text-sm font-black ${style.textColor} text-center max-w-[120px] leading-tight drop-shadow-[0_0_5px_rgba(0,0,0,0.8)]`}
      >
        {node.name}
      </motion.span>

      {/* Enemy preview for unlocked/active */}
      {(node.status === "unlocked" || node.status === "active") && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-red-950/60 border border-red-500/30 px-2 py-1 rounded-md mt-1 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
        >
          <span className="text-[10px] text-red-300 font-bold uppercase tracking-widest flex items-center gap-1">
            {node.enemy.icon} {node.enemy.name}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
