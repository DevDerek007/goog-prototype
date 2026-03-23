"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  popup: { amount: number; key: number } | null;
  onDone: () => void;
}

export default function XpPopup({ popup, onDone }: Props) {
  useEffect(() => {
    if (!popup) return;
    const timer = setTimeout(onDone, 1800);
    return () => clearTimeout(timer);
  }, [popup, onDone]);

  return (
    <AnimatePresence>
      {popup && (
        <motion.div
          key={popup.key}
          initial={{ opacity: 0, y: 30, scale: 0.5 }}
          animate={{ opacity: 1, y: -20, scale: 1 }}
          exit={{ opacity: 0, y: -80, scale: 0.8 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="fixed top-[30%] left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="bg-green-500/90 backdrop-blur-md border-2 border-green-300 text-white font-black text-3xl px-10 py-5 rounded-2xl shadow-[0_0_40px_rgba(34,197,94,0.5)] flex items-center gap-3">
            <span className="text-4xl">✨</span>
            +{popup.amount} XP
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
