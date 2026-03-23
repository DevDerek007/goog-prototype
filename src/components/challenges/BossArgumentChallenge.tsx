"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldExclamationIcon, CheckBadgeIcon, SparklesIcon } from "@heroicons/react/24/solid";
import type { BossArgumentChallenge as BossArgumentChallengeType } from "@/lib/types";

interface Props {
  challenge: BossArgumentChallengeType;
  onCorrect: () => void;
  onWrong: () => void;
  disabled: boolean;
}

export default function BossArgumentChallenge({ challenge, onCorrect, onWrong, disabled }: Props) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const toggleCard = useCallback(
    (id: string) => {
      if (submitted || disabled) return;
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    [submitted, disabled]
  );

  const handlePurify = useCallback(() => {
    if (submitted || disabled) return;
    setSubmitted(true);

    const requiredSet = new Set(challenge.requiredCardIds);
    const correct =
      selectedIds.size === requiredSet.size &&
      [...selectedIds].every((id) => requiredSet.has(id));

    setIsCorrect(correct);
    if (correct) onCorrect();
    else onWrong();
  }, [submitted, disabled, selectedIds, challenge.requiredCardIds, onCorrect, onWrong]);

  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto">
      {/* Boss Statement */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full bg-red-900/20 border-2 border-red-500/60 rounded-[2rem] p-8 mb-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="flex items-start gap-4 relative z-10">
          <div className="w-16 h-16 bg-red-900/50 border-2 border-red-500 rounded-2xl flex items-center justify-center shrink-0">
            <ShieldExclamationIcon className="w-9 h-9 text-red-400" />
          </div>
          <div>
            <span className="text-red-400 font-black text-xs uppercase tracking-widest">Boss Claims:</span>
            <p className="text-xl lg:text-2xl font-bold text-red-200 mt-2 leading-relaxed">
              {challenge.bossStatement}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Instruction */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-slate-400 font-bold text-center mb-8 text-lg"
      >
        Select the <span className="text-indigo-400">correct evidence</span> to disprove the Boss. Choose wisely!
      </motion.p>

      {/* Evidence Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-8">
        {challenge.evidenceCards.map((card, i) => {
          const isSelected = selectedIds.has(card.id);

          let cardBorder = "border-slate-700 hover:border-slate-500";
          let cardBg = "bg-slate-800 hover:bg-slate-750";
          let selectDot = "bg-slate-700 border-slate-600";

          if (isSelected && !submitted) {
            cardBorder = "border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.3)]";
            cardBg = "bg-indigo-900/20";
            selectDot = "bg-indigo-500 border-indigo-400";
          }

          if (submitted) {
            if (card.isCorrect && isSelected) {
              cardBorder = "border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]";
              cardBg = "bg-green-900/20";
              selectDot = "bg-green-500 border-green-400";
            } else if (card.isCorrect && !isSelected) {
              cardBorder = "border-green-500/40";
              cardBg = "bg-green-900/10";
              selectDot = "bg-green-500/50 border-green-500/30";
            } else if (!card.isCorrect && isSelected) {
              cardBorder = "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)]";
              cardBg = "bg-red-900/20";
              selectDot = "bg-red-500 border-red-400";
            } else {
              cardBorder = "border-slate-700 opacity-40";
              cardBg = "bg-slate-800";
            }
          }

          return (
            <motion.button
              key={card.id}
              onClick={() => toggleCard(card.id)}
              disabled={submitted || disabled}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={!submitted ? { scale: 1.02 } : {}}
              whileTap={!submitted ? { scale: 0.98 } : {}}
              className={`${cardBg} border-2 ${cardBorder} rounded-2xl p-6 text-left transition-all flex items-start gap-4`}
            >
              {/* Selection Indicator */}
              <div
                className={`w-6 h-6 rounded-full border-2 ${selectDot} shrink-0 mt-1 flex items-center justify-center transition-all`}
              >
                {(isSelected || (submitted && card.isCorrect)) && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-3 h-3 bg-white rounded-full"
                  />
                )}
              </div>
              <span className="text-base font-bold text-slate-200 leading-relaxed">{card.text}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Purify Button */}
      {!submitted && !disabled && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={handlePurify}
          disabled={selectedIds.size === 0}
          whileHover={selectedIds.size > 0 ? { scale: 1.03 } : {}}
          whileTap={selectedIds.size > 0 ? { scale: 0.97 } : {}}
          className={`w-full max-w-md py-6 rounded-[2rem] font-black text-2xl border-b-[8px] transition-all tracking-widest ${
            selectedIds.size > 0
              ? "bg-gradient-to-b from-blue-500 to-indigo-600 text-white border-indigo-800 active:border-b-0 active:translate-y-[8px] shadow-2xl shadow-indigo-900/40 cursor-pointer"
              : "bg-slate-700 text-slate-500 border-slate-900 cursor-not-allowed"
          }`}
        >
          ⚔️ PURIFY LOGIC
        </motion.button>
      )}

      {/* Result: Refutation */}
      <AnimatePresence>
        {submitted && isCorrect && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 w-full bg-green-900/20 border-2 border-green-500/50 rounded-[2rem] p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-48 h-48 bg-green-500/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <CheckBadgeIcon className="w-8 h-8 text-green-400" />
              <span className="text-green-400 font-black text-lg">BOSS PURIFIED!</span>
            </div>
            <p className="text-green-200 font-medium text-lg leading-relaxed relative z-10">
              {challenge.refutation}
            </p>
          </motion.div>
        )}

        {submitted && !isCorrect && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 w-full bg-amber-900/20 border-2 border-amber-500/50 rounded-2xl p-6 flex items-start gap-3"
          >
            <SparklesIcon className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-amber-200 font-medium">
              <strong className="text-white">Not quite!</strong> The correct evidence has been highlighted. Study the correct cards to understand why.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
