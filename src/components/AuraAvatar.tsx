"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import type { AuraMode, AuraSize } from "@/lib/types";

const sizeMap: Record<AuraSize, string> = {
  sm: "w-12 h-12 rounded-xl",
  md: "w-20 h-20 rounded-2xl",
  lg: "w-40 h-40 rounded-[2rem]",
  xl: "w-48 h-48 lg:w-64 lg:h-64 rounded-[3rem]",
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
        flex items-center justify-center select-none overflow-hidden relative ${className}
      `}
    >
      <img 
        src="/Goog_Logo/Goog - logo.jpg" 
        alt="Goog Logo" 
        className="w-full h-full object-contain drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)] relative z-10" 
      />
    </motion.div>
  );
}
