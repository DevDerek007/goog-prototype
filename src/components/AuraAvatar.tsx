"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import type { AuraMode, AuraSize } from "@/lib/types";

const sizeMap: Record<AuraSize, string> = {
  sm: "w-12 h-12 text-2xl rounded-xl",
  md: "w-20 h-20 text-5xl rounded-2xl",
  lg: "w-40 h-40 text-[6rem] rounded-[2rem]",
  xl: "w-48 h-48 lg:w-64 lg:h-64 text-8xl lg:text-[9rem] rounded-[3rem]",
};

const modeAnimations: Record<AuraMode, TargetAndTransition> = {
  idle: {},
  bounce: { y: [0, -10, 0], transition: { duration: 4, repeat: Infinity } },
  celebrate: { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0], transition: { repeat: Infinity, duration: 2 } },
  think: { rotate: [0, -3, 3, 0], transition: { duration: 3, repeat: Infinity } },
};

interface AuraAvatarProps {
  size?: AuraSize;
  mode?: AuraMode;
  withGradient?: boolean;
  className?: string;
}

export default function AuraAvatar({
  size = "md",
  mode = "idle",
  withGradient = false,
  className = "",
}: AuraAvatarProps) {
  return (
    <motion.div
      animate={modeAnimations[mode]}
      className={`
        ${sizeMap[size]}
        ${withGradient
          ? "bg-gradient-to-br from-indigo-500 to-purple-600 border-4 border-indigo-400/50 shadow-[0_0_40px_rgba(99,102,241,0.4)]"
          : "bg-slate-900 border-8 border-indigo-500/50 shadow-[0_20px_50px_rgba(99,102,241,0.5)]"
        }
        flex items-center justify-center select-none ${className}
      `}
    >
      <span className="drop-shadow-md">🦍</span>
    </motion.div>
  );
}
