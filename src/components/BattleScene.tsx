"use client";

import { motion, AnimatePresence, type TargetAndTransition } from "framer-motion";
import type { BattleState } from "@/lib/types";

interface Props {
  battle: BattleState;
  heroIcon: string;
  className?: string;
}

export default function BattleScene({ battle, heroIcon, className = "" }: Props) {
  const heroHPPercent = (battle.heroHP / battle.heroMaxHP) * 100;
  const enemyHPPercent = (battle.enemyHP / battle.enemyMaxHP) * 100;

  const heroAnim: TargetAndTransition = battle.heroAttacking
    ? { x: [0, 60, 0], transition: { duration: 0.4 } }
    : battle.enemyAttacking
    ? { x: [0, -8, 8, -4, 0], transition: { duration: 0.3 } }
    : {};

  const enemyAnim: TargetAndTransition = battle.enemyAttacking
    ? { x: [0, -60, 0], transition: { duration: 0.4 } }
    : battle.heroAttacking
    ? { x: [0, 8, -8, 4, 0], transition: { duration: 0.3 } }
    : {};

  return (
    <div className={`bg-slate-900/60 border-2 border-slate-700 rounded-[2rem] p-6 lg:p-8 relative overflow-hidden ${className}`}>
      {/* Battle terrain */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-20 pointer-events-none" />

      {/* HP Bars */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        {/* Hero HP */}
        <div className="flex-1 max-w-[45%]">
          <div className="flex justify-between text-xs font-bold mb-1">
            <span className="text-green-400 uppercase tracking-widest">Scholar</span>
            <span className="text-slate-400">{battle.heroHP}/{battle.heroMaxHP}</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <motion.div
              animate={{ width: `${heroHPPercent}%` }}
              transition={{ type: "spring", stiffness: 80 }}
              className={`h-full rounded-full ${heroHPPercent > 50 ? "bg-green-500" : heroHPPercent > 25 ? "bg-yellow-500" : "bg-red-500"}`}
            />
          </div>
        </div>

        {/* VS badge */}
        <div className="px-4">
          <span className="text-slate-600 font-black text-lg">VS</span>
        </div>

        {/* Enemy HP */}
        <div className="flex-1 max-w-[45%]">
          <div className="flex justify-between text-xs font-bold mb-1">
            <span className="text-red-400 uppercase tracking-widest">{battle.enemyName}</span>
            <span className="text-slate-400">{battle.enemyHP}/{battle.enemyMaxHP}</span>
          </div>
          <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
            <motion.div
              animate={{ width: `${enemyHPPercent}%` }}
              transition={{ type: "spring", stiffness: 80 }}
              className="h-full rounded-full bg-red-500"
            />
          </div>
        </div>
      </div>

      {/* Characters */}
      <div className="flex items-center justify-between px-4 lg:px-12 py-8 relative z-10">
        {/* Hero */}
        <motion.div
          animate={heroAnim}
          className="flex flex-col items-center"
        >
          <div className={`w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-indigo-900/40 border-4 ${
            battle.enemyAttacking ? "border-red-500" : "border-indigo-500"
          } flex items-center justify-center text-5xl lg:text-7xl shadow-lg transition-colors`}>
            {heroIcon}
          </div>
          <span className="text-indigo-300 font-black text-sm mt-2">Scholar</span>
        </motion.div>

        {/* Battle effects */}
        <AnimatePresence>
          {battle.heroAttacking && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, x: -20 }}
              animate={{ opacity: 1, scale: 1.2, x: 20 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-5xl absolute left-1/2 -translate-x-1/2"
            >
              ⚔️
            </motion.div>
          )}
          {battle.enemyAttacking && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, x: 20 }}
              animate={{ opacity: 1, scale: 1.2, x: -20 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-5xl absolute left-1/2 -translate-x-1/2"
            >
              💥
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enemy */}
        <motion.div
          animate={enemyAnim}
          className="flex flex-col items-center"
        >
          <div className={`w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-red-900/40 border-4 ${
            battle.heroAttacking ? "border-yellow-500" : "border-red-500"
          } flex items-center justify-center text-5xl lg:text-7xl shadow-lg transition-colors`}>
            {battle.enemyIcon}
          </div>
          <span className="text-red-300 font-black text-sm mt-2">{battle.enemyName}</span>
        </motion.div>
      </div>

      {/* Battle Log */}
      <div className="mt-4 bg-slate-900/80 border border-slate-700 rounded-xl p-4 max-h-24 overflow-y-auto custom-scrollbar relative z-10">
        {battle.battleLog.slice(-3).map((msg, i) => (
          <motion.p
            key={`${battle.turnCount}-${i}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xs text-slate-400 font-medium py-0.5"
          >
            <span className="text-slate-600 mr-2">›</span>{msg}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
