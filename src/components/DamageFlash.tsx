"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  active: boolean;
  onDone: () => void;
}

export default function DamageFlash({ active, onDone }: Props) {
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(onDone, 600);
    return () => clearTimeout(timer);
  }, [active, onDone]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0.8 }}
          animate={{ opacity: [0.8, 0.4, 0.7, 0] }}
          transition={{ duration: 0.6, times: [0, 0.15, 0.3, 1] }}
          className="fixed inset-0 z-[60] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, transparent 40%, rgba(220, 38, 38, 0.5) 100%)",
          }}
        />
      )}
    </AnimatePresence>
  );
}
