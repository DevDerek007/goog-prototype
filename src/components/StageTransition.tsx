"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import type { AdventureStage } from "@/lib/types";
import AuraAvatar from "@/components/AuraAvatar";

interface Props {
  stage: AdventureStage;
  stageNumber: number;
  totalStages: number;
  onComplete: () => void;
}

export default function StageTransition({ stage, stageNumber, totalStages, onComplete }: Props) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900 z-50 flex items-center justify-center p-6"
    >
      {/* Ambient bg */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-[150%] h-[150%] opacity-20 pointer-events-none"
        style={{ background: "conic-gradient(from 0deg, #3B82F6, #4F46E5, #A855F7, #3B82F6)" }}
      />

      <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
        {/* Stage Progress Dots */}
        <div className="flex items-center gap-3 mb-10">
          {Array.from({ length: totalStages }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 * i }}
              className={`w-4 h-4 rounded-full transition-colors ${
                i < stageNumber
                  ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"
                  : i === stageNumber
                  ? "bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.6)] scale-125"
                  : "bg-slate-700"
              }`}
            />
          ))}
        </div>

        {/* Stage Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
          className="text-8xl mb-6"
        >
          {stage.icon}
        </motion.div>

        {/* Stage Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl lg:text-6xl font-black text-white mb-3 tracking-tight"
        >
          Stage {stageNumber + 1}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-2xl lg:text-3xl font-black text-indigo-400 mb-2"
        >
          {stage.name}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-slate-400 font-bold text-lg uppercase tracking-widest mb-10"
        >
          {stage.subtitle}
        </motion.p>

        {/* Aura narration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex items-start gap-4 bg-slate-800/80 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-6 w-full"
        >
          <AuraAvatar size="sm" mode="think" />
          <p className="text-indigo-200 font-medium text-left leading-relaxed italic">
            &quot;{stage.narration}&quot;
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
