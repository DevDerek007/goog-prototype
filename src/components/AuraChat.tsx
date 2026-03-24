"use client";

import { motion, AnimatePresence } from "framer-motion";
import AuraAvatar from "./AuraAvatar";

interface AuraChatProps {
  visible: boolean;
  message: string;
  className?: string;
}

export default function AuraChat({ visible, message, className = "" }: AuraChatProps) {
  return (
    <div className={`min-h-[150px] ${className}`}>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring" }}
            className="flex items-start gap-4"
          >
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center border-b-[4px] border-indigo-800 shrink-0 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-sm -z-10" />
              <img src="/Goog_Logo/Goog - logo.jpg" alt="Goog Logo" className="w-[60%] h-[60%] object-contain drop-shadow-md" />
            </div>
            <div className="bg-indigo-900/40 border-2 border-indigo-500/50 p-4 rounded-tr-3xl rounded-br-3xl rounded-bl-3xl relative mt-2 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
              <p className="text-indigo-100 font-medium text-sm lg:text-base">
                <strong className="text-indigo-400">Aura&apos;s Insight:</strong> {message}
              </p>
              <div className="absolute -left-2 top-0 w-4 h-4 bg-indigo-900/40 border-l-2 border-t-2 border-indigo-500/50 rotate-[-45deg] translate-y-3" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
