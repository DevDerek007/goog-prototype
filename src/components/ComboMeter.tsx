"use client";

import { motion } from "framer-motion";
import { BoltIcon } from "@heroicons/react/24/solid";
import { COMBO_MAX } from "@/lib/constants";

interface ComboMeterProps {
  combo: number;
  className?: string;
}

export default function ComboMeter({ combo, className = "" }: ComboMeterProps) {
  return (
    <div className={`p-6 bg-slate-900 rounded-[2rem] border-2 border-slate-700 shadow-inner ${className}`}>
      <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-4">
        Synthesis Combos
      </span>
      <div className="flex gap-4">
        {Array.from({ length: COMBO_MAX }, (_, i) => i + 1).map((step) => (
          <motion.div
            key={step}
            className={`flex-1 aspect-square rounded-2xl border-2 flex items-center justify-center ${
              combo >= step
                ? "bg-blue-500 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.6)]"
                : "bg-slate-800 border-slate-700"
            }`}
            animate={
              combo === step
                ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
                : {}
            }
          >
            {combo >= step && <BoltIcon className="w-8 h-8 text-white" />}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
