"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { FlashcardChallenge as FlashcardChallengeType } from "@/lib/types";

interface Props {
  challenge: FlashcardChallengeType;
  onCorrect: () => void;
  onWrong: () => void;
  disabled: boolean;
}

export default function FlashcardChallenge({ challenge, onCorrect, onWrong, disabled }: Props) {
  const [timeLeft, setTimeLeft] = useState(challenge.timerSeconds);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  // Randomize left/right placement
  const [options] = useState(() => {
    const opts = [challenge.correctAnswer, challenge.wrongAnswer];
    return Math.random() > 0.5 ? opts : opts.reverse();
  });

  // Timer countdown
  useEffect(() => {
    if (answered || disabled) return;
    if (timeLeft <= 0) {
      const t = setTimeout(() => {
        setAnswered(true);
        onWrong();
      }, 0);
      return () => clearTimeout(t);
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, answered, disabled, onWrong]);

  const handleSelect = useCallback(
    (answer: string) => {
      if (answered || disabled) return;
      setSelectedAnswer(answer);
      setAnswered(true);
      if (answer === challenge.correctAnswer) {
        onCorrect();
      } else {
        onWrong();
      }
    },
    [answered, disabled, challenge.correctAnswer, onCorrect, onWrong]
  );

  const timerPercent = (timeLeft / challenge.timerSeconds) * 100;
  const timerColor = timeLeft > 3 ? "text-blue-400" : "text-red-400";
  const ringColor = timeLeft > 3 ? "stroke-blue-500" : "stroke-red-500";

  return (
    <div className="flex flex-col items-center w-full max-w-3xl mx-auto">
      {/* Timer Ring */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-32 h-32 mb-10"
      >
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(51 65 85)" strokeWidth="6" />
          <motion.circle
            cx="50" cy="50" r="44" fill="none"
            className={ringColor}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 44}`}
            animate={{ strokeDashoffset: (2 * Math.PI * 44) * (1 - timerPercent / 100) }}
            transition={{ duration: 1, ease: "linear" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            key={timeLeft}
            initial={{ scale: 1.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`text-4xl font-black ${timerColor}`}
          >
            {timeLeft}
          </motion.span>
        </div>
      </motion.div>

      {/* Question */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl lg:text-4xl font-black text-white text-center mb-12 leading-tight"
      >
        {challenge.question}
      </motion.h2>

      {/* Two Big Button Options */}
      <div className="grid grid-cols-2 gap-6 w-full">
        {options.map((option) => {
          const isCorrectOption = option === challenge.correctAnswer;
          const isSelected = selectedAnswer === option;

          let borderClass = "border-slate-600";
          let bgClass = "bg-slate-800 hover:bg-slate-700";
          if (answered && isSelected && isCorrectOption) {
            borderClass = "border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]";
            bgClass = "bg-green-900/30";
          } else if (answered && isSelected && !isCorrectOption) {
            borderClass = "border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.4)]";
            bgClass = "bg-red-900/30";
          } else if (answered && isCorrectOption) {
            borderClass = "border-green-500/50";
            bgClass = "bg-green-900/20";
          }

          return (
            <motion.button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={answered || disabled}
              whileHover={!answered ? { scale: 1.03, translateY: -4 } : {}}
              whileTap={!answered ? { scale: 0.97 } : {}}
              className={`${bgClass} border-4 ${borderClass} rounded-[2rem] p-8 lg:p-12 text-center transition-all border-b-[8px] active:border-b-4 active:translate-y-1`}
            >
              <span className="text-2xl lg:text-3xl font-black text-white">{option}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Timeout message */}
      <AnimatePresence>
        {answered && timeLeft <= 0 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-400 font-bold text-lg mt-8 text-center"
          >
            ⏰ Time&apos;s up! The answer was <span className="text-white">{challenge.correctAnswer}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
