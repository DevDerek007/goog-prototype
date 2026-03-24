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
    <div className={`bg-surface-base/90 border-[3px] border-indigo-500/30 rounded-[2.5rem] p-6 lg:p-10 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] ${className}`}>
      {/* Battle terrain */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 via-transparent to-transparent pointer-events-none" />

      {/* HP Bars */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        {/* Hero HP */}
        <div className="flex-1 max-w-[42%]">
          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1.5">
            <span className="text-cyan-400 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">Scholar</span>
            <span className="text-cyan-100/70">{battle.heroHP}/{battle.heroMaxHP}</span>
          </div>
          <div className="w-full h-4 bg-slate-900/80 rounded-full overflow-hidden border border-indigo-900/50 relative shadow-inner">
            {/* Segmentation lines */}
            <div className="absolute inset-0 flex justify-between px-[20%] pointer-events-none z-10 opacity-30">
              <div className="w-0.5 h-full bg-slate-950" />
              <div className="w-0.5 h-full bg-slate-950" />
              <div className="w-0.5 h-full bg-slate-950" />
              <div className="w-0.5 h-full bg-slate-950" />
            </div>
            <motion.div
              animate={{ width: `${heroHPPercent}%` }}
              transition={{ type: "spring", stiffness: 80 }}
              className={`h-full relative ${heroHPPercent > 50 ? "bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.8)]" : heroHPPercent > 25 ? "bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.8)]" : "bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)]"}`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
            </motion.div>
          </div>
        </div>

        {/* VS badge */}
        <div className="px-2 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-indigo-950 border border-indigo-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.5)] z-20">
            <span className="text-indigo-400 font-black text-sm tracking-widest italic">VS</span>
          </div>
        </div>

        {/* Enemy HP */}
        <div className="flex-1 max-w-[42%]">
          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1.5">
            <span className="text-plasma-400 drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">{battle.enemyName}</span>
            <span className="text-plasma-100/70">{battle.enemyHP}/{battle.enemyMaxHP}</span>
          </div>
          <div className="w-full h-4 bg-slate-900/80 rounded-full overflow-hidden border border-indigo-900/50 relative shadow-inner">
            {/* Segmentation lines */}
            <div className="absolute inset-0 flex justify-between px-[20%] pointer-events-none z-10 opacity-30">
              <div className="w-0.5 h-full bg-slate-950" />
              <div className="w-0.5 h-full bg-slate-950" />
              <div className="w-0.5 h-full bg-slate-950" />
              <div className="w-0.5 h-full bg-slate-950" />
            </div>
            <motion.div
              animate={{ width: `${enemyHPPercent}%` }}
              transition={{ type: "spring", stiffness: 80 }}
              className="h-full relative bg-plasma-500 shadow-[0_0_15px_rgba(217,70,239,0.8)]"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Characters */}
      <div className="flex items-center justify-between px-4 lg:px-12 py-8 relative z-10">
        {/* Hero */}
        <motion.div
          animate={heroAnim}
          className="flex flex-col items-center relative z-20"
        >
          <div className={`w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-indigo-900/60 border-4 ${
            battle.enemyAttacking ? "border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.8)]" : "border-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.5)]"
          } flex items-center justify-center text-5xl lg:text-7xl transition-all relative overflow-hidden backdrop-blur-sm`}>
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-transparent pointer-events-none" />
            <span className="drop-shadow-lg">{heroIcon}</span>
          </div>
          <span className="text-cyan-300 font-black text-xs tracking-widest uppercase mt-3 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">Scholar</span>
          
          {/* Hero Taking Damage Text */}
          <AnimatePresence>
            {battle.enemyAttacking && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 0 }}
                animate={{ opacity: 1, scale: 1.5, y: -40 }}
                exit={{ opacity: 0, scale: 1, y: -60 }}
                className="absolute -top-6 text-red-500 font-black text-2xl drop-shadow-[0_0_10px_rgba(239,68,68,1)] z-30"
              >
                -25 DMG!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Battle effects */}
        <AnimatePresence>
          {battle.heroAttacking && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, x: -40, rotate: -45 }}
              animate={{ opacity: 1, scale: 1.5, x: 40, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
              className="text-6xl absolute left-1/2 -translate-x-1/2 drop-shadow-[0_0_20px_rgba(6,182,212,0.8)] z-30"
            >
              💫
            </motion.div>
          )}
          {battle.enemyAttacking && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, x: 40, rotate: 45 }}
              animate={{ opacity: 1, scale: 1.5, x: -40, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: -45 }}
              className="text-6xl absolute left-1/2 -translate-x-1/2 drop-shadow-[0_0_20px_rgba(239,68,68,0.8)] z-30"
            >
              🔥
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enemy */}
        <motion.div
          animate={enemyAnim}
          className="flex flex-col items-center relative z-20"
        >
          <div className={`w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-slate-900/60 border-4 ${
            battle.heroAttacking ? "border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.8)]" : "border-plasma-500 shadow-[0_0_20px_rgba(217,70,239,0.3)]"
          } flex items-center justify-center text-5xl lg:text-7xl transition-all relative overflow-hidden backdrop-blur-sm`}>
            <div className="absolute inset-0 bg-gradient-to-tr from-plasma-500/20 to-transparent pointer-events-none" />
            <span className="drop-shadow-lg">{battle.enemyIcon}</span>
          </div>
          <span className="text-plasma-300 font-black text-xs tracking-widest uppercase mt-3 drop-shadow-[0_0_5px_rgba(217,70,239,0.5)]">{battle.enemyName}</span>

          {/* Enemy Taking Damage Text */}
          <AnimatePresence>
            {battle.heroAttacking && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 0 }}
                animate={{ opacity: 1, scale: 1.5, y: -40 }}
                exit={{ opacity: 0, scale: 1, y: -60 }}
                className="absolute -top-6 text-yellow-400 font-black text-2xl drop-shadow-[0_0_10px_rgba(250,204,21,1)] z-30"
              >
                CRITICAL!
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Battle Log */}
      <div className="mt-6 bg-slate-950/80 border border-indigo-500/30 rounded-xl p-4 max-h-24 overflow-y-auto custom-scrollbar relative z-10 shadow-inner">
        {battle.battleLog.slice(-3).map((msg, i) => (
          <motion.p
            key={`${battle.turnCount}-${i}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-[10px] font-black uppercase tracking-wider py-0.5 ${msg.includes("Enemy") || msg.includes("strikes") ? "text-plasma-300" : "text-cyan-300"}`}
          >
            <span className="text-slate-500 mr-2">›</span>{msg}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
