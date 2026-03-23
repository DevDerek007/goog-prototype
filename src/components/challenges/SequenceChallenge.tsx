"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowUpIcon, ArrowDownIcon, CheckIcon } from "@heroicons/react/24/solid";
import type { SequenceChallenge as SequenceChallengeType } from "@/lib/types";

interface Props {
  challenge: SequenceChallengeType;
  onCorrect: () => void;
  onWrong: () => void;
  disabled: boolean;
}

export default function SequenceChallenge({ challenge, onCorrect, onWrong, disabled }: Props) {
  const [items, setItems] = useState<string[]>(challenge.shuffledOrder);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const moveItem = useCallback(
    (index: number, direction: "up" | "down") => {
      if (submitted || disabled) return;
      const newItems = [...items];
      const targetIndex = direction === "up" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= newItems.length) return;
      [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
      setItems(newItems);
    },
    [items, submitted, disabled]
  );

  const handleSubmit = useCallback(() => {
    if (submitted || disabled) return;
    setSubmitted(true);
    const correct = items.every((item, i) => item === challenge.correctOrder[i]);
    setIsCorrect(correct);
    if (correct) onCorrect();
    else onWrong();
  }, [items, challenge.correctOrder, submitted, disabled, onCorrect, onWrong]);

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl lg:text-4xl font-black text-white text-center mb-4 leading-tight"
      >
        {challenge.instruction}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-slate-400 font-medium text-center mb-10 text-lg"
      >
        Use the arrows to arrange in the correct order, then lock in your answer.
      </motion.p>

      <div className="flex flex-col gap-4 w-full">
        {items.map((item, i) => {
          let itemBorder = "border-slate-600";
          let itemBg = "bg-slate-800";
          let numberBg = "bg-slate-700";

          if (submitted) {
            const isInCorrectPosition = item === challenge.correctOrder[i];
            if (isInCorrectPosition) {
              itemBorder = "border-green-500";
              itemBg = "bg-green-900/20";
              numberBg = "bg-green-600";
            } else {
              itemBorder = "border-red-500/60";
              itemBg = "bg-red-900/10";
              numberBg = "bg-red-600/80";
            }
          }

          return (
            <motion.div
              key={item}
              layout
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 300, delay: i * 0.1 }}
              className={`${itemBg} border-2 ${itemBorder} rounded-2xl p-5 flex items-center gap-4 transition-all`}
            >
              {/* Step Number */}
              <div className={`w-10 h-10 ${numberBg} rounded-xl flex items-center justify-center font-black text-white text-lg shrink-0`}>
                {i + 1}
              </div>

              {/* Step Label */}
              <span className="flex-1 text-lg lg:text-xl font-bold text-white">{item}</span>

              {/* Move Buttons */}
              {!submitted && !disabled && (
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => moveItem(i, "up")}
                    disabled={i === 0}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      i === 0 ? "bg-slate-800 text-slate-700" : "bg-slate-700 text-white hover:bg-indigo-600"
                    }`}
                  >
                    <ArrowUpIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveItem(i, "down")}
                    disabled={i === items.length - 1}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      i === items.length - 1 ? "bg-slate-800 text-slate-700" : "bg-slate-700 text-white hover:bg-indigo-600"
                    }`}
                  >
                    <ArrowDownIcon className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Result icon */}
              {submitted && item === challenge.correctOrder[i] && (
                <CheckIcon className="w-6 h-6 text-green-400 shrink-0" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Submit Button */}
      {!submitted && !disabled && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={handleSubmit}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-8 w-full max-w-md bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-black text-xl py-5 rounded-2xl shadow-2xl border-b-[6px] border-indigo-900 active:border-b-2 active:translate-y-1 transition-all"
        >
          LOCK IN ORDER
        </motion.button>
      )}

      {/* Result feedback */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`mt-8 p-6 rounded-2xl border-2 text-center w-full ${
            isCorrect
              ? "bg-green-900/20 border-green-500/50 text-green-300"
              : "bg-red-900/20 border-red-500/50 text-red-300"
          }`}
        >
          <span className="font-black text-xl">
            {isCorrect ? "✅ Perfect Sequence!" : "❌ Not quite right — the correct order is shown above."}
          </span>
        </motion.div>
      )}
    </div>
  );
}
