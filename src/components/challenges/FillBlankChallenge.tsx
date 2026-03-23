"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SparklesIcon, LightBulbIcon } from "@heroicons/react/24/solid";
import type { FillBlankChallenge as FillBlankChallengeType } from "@/lib/types";

interface Props {
  challenge: FillBlankChallengeType;
  onCorrect: () => void;
  onWrong: () => void;
  disabled: boolean;
}

export default function FillBlankChallenge({ challenge, onCorrect, onWrong, disabled }: Props) {
  const [inputValue, setInputValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [revealedLetters, setRevealedLetters] = useState(0);

  const handleSubmit = useCallback(() => {
    if (submitted || disabled || !inputValue.trim()) return;
    setSubmitted(true);
    const correct = inputValue.trim().toLowerCase() === challenge.correctWord.toLowerCase();
    setIsCorrect(correct);
    if (correct) onCorrect();
    else onWrong();
  }, [inputValue, submitted, disabled, challenge.correctWord, onCorrect, onWrong]);

  const handleRevealHint = useCallback(() => {
    setShowHint(true);
    setRevealedLetters((prev) => Math.min(prev + 1, challenge.correctWord.length));
  }, [challenge.correctWord.length]);

  // Build hint display
  const hintDisplay = challenge.correctWord
    .split("")
    .map((char, i) => (i < revealedLetters ? char : "_"))
    .join(" ");

  // Split sentence around blank
  const parts = challenge.sentence.split("__BLANK__");

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto">
      {/* Sentence with blank */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/80 border-2 border-slate-700 rounded-[2rem] p-8 lg:p-12 mb-8 w-full"
      >
        <p className="text-xl lg:text-2xl font-bold text-slate-300 leading-relaxed text-center">
          {parts[0]}
          <span className="inline-flex items-center mx-2">
            {!submitted ? (
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                disabled={submitted || disabled}
                placeholder="type here..."
                className={`bg-slate-900 border-b-4 px-4 py-2 text-center font-black text-xl lg:text-2xl rounded-xl outline-none transition-all w-48 ${
                  submitted
                    ? isCorrect
                      ? "border-green-500 text-green-400"
                      : "border-red-500 text-red-400"
                    : "border-indigo-500 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
                }`}
              />
            ) : (
              <span
                className={`font-black text-xl lg:text-2xl px-4 py-2 rounded-xl ${
                  isCorrect
                    ? "bg-green-900/30 text-green-400 border-2 border-green-500"
                    : "bg-red-900/30 text-red-400 border-2 border-red-500 line-through"
                }`}
              >
                {inputValue || "???"}
              </span>
            )}
          </span>
          {parts[1]}
        </p>
      </motion.div>

      {/* AI Hint Section */}
      <div className="w-full mb-8">
        {!submitted && !disabled && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            onClick={handleRevealHint}
            whileHover={{ scale: 1.02 }}
            className="flex items-center gap-3 bg-indigo-900/30 border-2 border-indigo-500/50 hover:border-indigo-400 rounded-2xl px-6 py-4 text-indigo-300 font-bold transition-all w-full"
          >
            <LightBulbIcon className="w-6 h-6 text-yellow-400" />
            <span>Ask Aura for a Letter Hint</span>
            <span className="ml-auto text-sm text-indigo-500">({revealedLetters}/{challenge.correctWord.length} revealed)</span>
          </motion.button>
        )}

        <AnimatePresence>
          {showHint && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 flex flex-col gap-4"
            >
              {/* Letter reveals */}
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 flex items-center justify-center">
                <span className="text-3xl font-mono font-black text-indigo-300 tracking-[0.5em]">
                  {hintDisplay}
                </span>
              </div>

              {/* AI contextual hint */}
              <div className="flex items-start gap-3 bg-slate-800/50 border border-indigo-500/30 rounded-2xl p-4">
                <SparklesIcon className="w-6 h-6 text-yellow-400 shrink-0 mt-0.5" />
                <p className="text-indigo-200 font-medium text-sm italic">
                  <strong className="text-indigo-400 not-italic">Aura whispers:</strong> {challenge.aiHint}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Submit Button */}
      {!submitted && !disabled && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={handleSubmit}
          disabled={!inputValue.trim()}
          whileHover={inputValue.trim() ? { scale: 1.03 } : {}}
          whileTap={inputValue.trim() ? { scale: 0.97 } : {}}
          className={`w-full max-w-md py-5 rounded-2xl font-black text-xl border-b-[6px] transition-all ${
            inputValue.trim()
              ? "bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-indigo-900 active:border-b-2 active:translate-y-1 shadow-2xl"
              : "bg-slate-700 text-slate-500 border-slate-900 cursor-not-allowed"
          }`}
        >
          FORGE ANSWER
        </motion.button>
      )}

      {/* Result */}
      {submitted && !isCorrect && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 bg-red-900/20 border-2 border-red-500/50 rounded-2xl p-5 text-center w-full"
        >
          <p className="text-red-300 font-bold text-lg">
            The correct word was: <span className="text-white font-black">{challenge.correctWord}</span>
          </p>
        </motion.div>
      )}
    </div>
  );
}
