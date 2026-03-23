"use client";

import Link from "next/link";
import { XMarkIcon, HeartIcon, BoltIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

export default function Quest() {
  const answerVars: any = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 border-x-4 border-slate-700 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20 pointer-events-none"></div>

      {/* Top HUD */}
      <motion.div 
        initial={{ y: -50 }} animate={{ y: 0 }} transition={{ type: "spring", damping: 20 }}
        className="w-full p-6 flex items-center justify-between bg-slate-800 border-b-4 border-slate-950 z-10 relative"
      >
        <Link href="/dashboard">
          <motion.button 
            whileHover={{ scale: 1.1, rotate: -15 }} whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center border-b-[3px] border-slate-900 active:border-b-0 active:translate-y-[3px] shadow-sm"
          >
            <XMarkIcon className="w-6 h-6 text-slate-400 font-black" />
          </motion.button>
        </Link>
        
        {/* Progress Bar */}
        <div className="flex-1 mx-4">
          <div className="w-full h-4 bg-slate-900 rounded-full border-2 border-slate-700 overflow-hidden relative">
             <motion.div 
                initial={{ width: "40%" }}
                animate={{ width: "60%" }}
                transition={{ duration: 1, type: "spring", bounce: 0.5 }}
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]"
             />
          </div>
        </div>

        {/* Lives / Energy */}
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.6, delay: 0.3 }}
          className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border-2 border-slate-700 shadow-inner"
        >
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
            <HeartIcon className="w-5 h-5 text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
          </motion.div>
          <span className="text-white font-black">3</span>
        </motion.div>
      </motion.div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 flex flex-col pt-12 z-10 relative">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="text-3xl font-black text-white mb-8 drop-shadow-lg"
        >
          What is the primary function of mitochondria?
        </motion.h2>

        <motion.div 
          initial="hidden" animate="show" transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
          className="flex flex-col gap-4"
        >
          
          <motion.button variants={answerVars} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97, translateY: 4 }} className="w-full bg-slate-800 border-2 border-slate-600 text-white rounded-3xl p-5 text-left flex items-center gap-4 hover:bg-slate-700 transition-colors border-b-[6px] active:border-b-2 active:translate-y-[4px]">
            <div className="w-8 h-8 rounded-full border-2 border-slate-500 flex items-center justify-center font-bold text-slate-400">1</div>
            <span className="text-lg font-semibold">Protein synthesis</span>
          </motion.button>

          <motion.button variants={answerVars} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97, translateY: 4 }} className="w-full bg-slate-800 border-2 border-blue-500 text-white rounded-3xl p-5 text-left flex items-center gap-4 hover:bg-slate-700 transition-colors border-b-[6px] border-b-blue-700 active:border-b-2 active:translate-y-[4px] shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <div className="w-8 h-8 rounded-full border-2 border-blue-400 bg-blue-500 flex items-center justify-center font-bold text-white shadow-inner">2</div>
            <span className="text-lg font-semibold text-blue-100">ATP production (Energy)</span>
          </motion.button>

          <motion.button variants={answerVars} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97, translateY: 4 }} className="w-full bg-slate-800 border-2 border-slate-600 text-white rounded-3xl p-5 text-left flex items-center gap-4 hover:bg-slate-700 transition-colors border-b-[6px] active:border-b-2 active:translate-y-[4px]">
            <div className="w-8 h-8 rounded-full border-2 border-slate-500 flex items-center justify-center font-bold text-slate-400">3</div>
            <span className="text-lg font-semibold">Cell division</span>
          </motion.button>

        </motion.div>

        {/* Mascot / Hint Area */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, type: "spring" }}
          className="mt-8 flex items-start gap-4"
        >
          <motion.div 
            animate={{ rotate: [6, 12, 6], y: [0, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl rotate-6 flex items-center justify-center border-b-[4px] border-blue-700 shrink-0 shadow-lg"
          >
             <span className="font-black text-2xl text-white drop-shadow-md">?</span>
          </motion.div>
          <div className="bg-slate-800 border-2 border-slate-700 p-4 rounded-tr-3xl rounded-b-3xl relative mt-2 shadow-lg">
            <p className="text-slate-300 font-medium">Hint: Think about what powers the cell, like a battery!</p>
            <div className="absolute -left-2 top-0 w-4 h-4 bg-slate-800 border-l-2 border-t-2 border-slate-700 rotate-[-45deg] translate-y-2"></div>
          </div>
        </motion.div>

      </div>

      {/* Action Bar */}
      <motion.div 
        initial={{ y: 100 }} animate={{ y: 0 }} transition={{ type: "spring", damping: 20 }}
        className="p-6 bg-slate-800 border-t-4 border-slate-950 flex justify-between items-center gap-4 z-20 relative"
      >
        <motion.button 
          whileHover={{ scale: 1.1, rotate: 15 }} whileTap={{ scale: 0.9 }}
          className="w-16 h-16 bg-slate-700 rounded-2xl flex flex-col items-center justify-center border-b-[4px] border-slate-900 active:border-b-0 active:translate-y-[4px] shadow-sm"
        >
          <BoltIcon className="w-8 h-8 text-yellow-500 drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]" />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98, translateY: 6 }}
          className="flex-1 bg-gradient-to-b from-green-400 to-green-500 text-white font-black text-xl py-5 rounded-2xl border-b-[6px] border-green-700 active:border-b-0 active:translate-y-[6px] transition-all shadow-xl shadow-green-900/40"
        >
          CHECK
        </motion.button>
      </motion.div>

    </div>
  );
}
