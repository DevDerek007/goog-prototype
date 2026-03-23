"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";
import type { McqChallenge as McqChallengeType } from "@/lib/types";

interface Props {
  challenge: McqChallengeType;
  onCorrect: () => void;
  onWrong: () => void;
  disabled: boolean;
}

export default function McqChallenge({ challenge, onCorrect, onWrong, disabled }: Props) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const isCorrect = selectedIndex === challenge.correctIndex;

  const handleSelect = useCallback(
    (index: number) => {
      if (submitted || disabled) return;
      setSelectedIndex(index);
      setSubmitted(true);
      if (index === challenge.correctIndex) {
        onCorrect();
      } else {
        onWrong();
      }
    },
    [submitted, disabled, challenge.correctIndex, onCorrect, onWrong]
  );

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto">
      {/* Question */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl lg:text-4xl font-black text-white text-center mb-12 leading-tight"
      >
        {challenge.question}
      </motion.h2>

      {/* Options */}
      <div className="flex flex-col gap-5 w-full">
        {challenge.options.map((option, i) => {
          const isThisCorrect = i === challenge.correctIndex;
          const isSelected = selectedIndex === i;

          let borderClass = "border-slate-600 hover:border-slate-500";
          let bgClass = "bg-slate-800 hover:bg-slate-700";
          let numberBg = "bg-slate-700 border-slate-500 text-slate-400";
          let icon = null;

          if (submitted) {
            if (isThisCorrect) {
              borderClass = "border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]";
              bgClass = "bg-green-900/20";
              numberBg = "bg-green-600 border-green-400 text-white";
              icon = <CheckCircleIcon className="w-7 h-7 text-green-400 shrink-0" />;
            } else if (isSelected && !isThisCorrect) {
              borderClass = "border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.3)]";
              bgClass = "bg-red-900/20";
              numberBg = "bg-red-600 border-red-400 text-white";
              icon = <XCircleIcon className="w-7 h-7 text-red-400 shrink-0" />;
            } else {
              borderClass = "border-slate-700";
              bgClass = "bg-slate-800/50 opacity-50";
            }
          }

          return (
            <motion.button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={submitted || disabled}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={!submitted ? { scale: 1.02, translateY: -2 } : {}}
              whileTap={!submitted ? { scale: 0.98 } : {}}
              className={`w-full ${bgClass} border-2 ${borderClass} rounded-[2rem] p-6 lg:p-7 flex items-center gap-5 text-left transition-all border-b-[6px] active:border-b-2 active:translate-y-1`}
            >
              {/* Number Circle */}
              <div
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-black text-lg shrink-0 ${numberBg} transition-all`}
              >
                {String.fromCharCode(65 + i)}
              </div>
              <span className="text-lg lg:text-xl font-bold text-white flex-1">{option}</span>
              {icon}
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`mt-8 w-full rounded-2xl border-2 p-6 ${
            isCorrect
              ? "bg-green-900/20 border-green-500/50"
              : "bg-amber-900/20 border-amber-500/50"
          }`}
        >
          <p className="text-amber-200 font-medium text-lg">
            <strong className="text-white">💡 Explanation:</strong> {challenge.explanation}
          </p>
        </motion.div>
      )}
    </div>
  );
}
