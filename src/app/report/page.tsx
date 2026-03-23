"use client";

import Link from "next/link";
import { UserCircleIcon, ChartBarIcon, FireIcon, TrophyIcon, ShieldCheckIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

export default function Report() {
  const containerVars: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars: any = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 pb-24 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
      
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="w-full p-6 flex flex-col items-center justify-center bg-slate-800/80 backdrop-blur-md border-b-2 border-slate-700 pt-10 sticky top-0 z-20 shadow-md"
      >
        <motion.h2 
          initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
          className="text-2xl font-black text-white"
        >
          Your Progress
        </motion.h2>
        <p className="text-slate-400 font-medium text-sm">Last 7 Days</p>
      </motion.div>

      <motion.div 
        variants={containerVars} initial="hidden" animate="show"
        className="p-6 flex flex-col gap-6 relative z-10"
      >
        
        {/* Top Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div variants={itemVars} whileHover={{ scale: 1.05 }} className="bg-slate-800 border-2 border-slate-700 rounded-3xl p-5 flex flex-col items-center text-center shadow-lg">
            <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center mb-2">
              <FireIcon className="w-7 h-7 text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
            </motion.div>
            <span className="text-3xl font-black text-white">12</span>
            <span className="text-slate-400 text-xs font-bold uppercase mt-1">Day Streak</span>
          </motion.div>

          <motion.div variants={itemVars} whileHover={{ scale: 1.05 }} className="bg-slate-800 border-2 border-slate-700 rounded-3xl p-5 flex flex-col items-center text-center shadow-lg">
            <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mb-2">
              <TrophyIcon className="w-7 h-7 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
            </motion.div>
            <span className="text-3xl font-black text-white">4,250</span>
            <span className="text-slate-400 text-xs font-bold uppercase mt-1">Total XP</span>
          </motion.div>
        </div>

        {/* Chart Area */}
        <motion.div variants={itemVars} className="bg-slate-800 border-2 border-slate-700 rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-[-50px] w-32 h-32 bg-green-500 rounded-full blur-[80px] opacity-10 pointer-events-none"></div>
          <h3 className="text-white font-bold text-lg mb-6">Quests Completed</h3>
          
          <div className="flex items-end justify-between h-40 gap-2">
            {[30, 50, 40, 70, 90, 60, 100].map((height, i) => (
              <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
                <div className="w-full bg-slate-900 rounded-t-lg h-full flex items-end justify-center relative overflow-hidden">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 1, type: "spring", delay: 0.3 + (i * 0.1) }}
                    className={`w-full rounded-t-lg transition-colors ${height === 100 ? 'bg-gradient-to-t from-green-500 to-green-400 shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 'bg-slate-700 group-hover:bg-slate-600'}`}
                  ></motion.div>
                </div>
                <span className="text-xs font-bold text-slate-500">{"SMTWTFS"[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Detailed Stats */}
        <motion.div variants={itemVars} className="bg-slate-800 border-2 border-slate-700 rounded-3xl p-5 flex flex-col gap-4 shadow-lg">
          
          <div className="flex justify-between items-center group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShieldCheckIcon className="w-6 h-6 text-blue-500" />
              </div>
              <span className="text-white font-semibold">Average Accuracy</span>
            </div>
            <span className="text-white font-black text-xl">88%</span>
          </div>

          <div className="h-px w-full bg-slate-700 my-1"></div>

          <div className="flex justify-between items-center group">
            <div className="flex items-center gap-3">
              <motion.div 
                whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}
                className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center"
              >
                <div className="w-5 h-5 bg-purple-500 rounded-sm rotate-45"></div>
              </motion.div>
              <span className="text-white font-semibold">Top Subject</span>
            </div>
            <span className="text-white font-black text-xl text-purple-400">Biology</span>
          </div>

        </motion.div>

      </motion.div>

      {/* Bottom Navigation */}
      <motion.div 
        initial={{ y: 100 }} animate={{ y: 0 }} transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-slate-800/90 backdrop-blur-lg border-t border-slate-700 p-4 pb-8 flex items-center justify-around z-30 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]"
      >
        <Link href="/dashboard">
          <motion.button whileHover={{ scale: 1.1 }} className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-slate-700 transition-colors">
              <UserCircleIcon className="w-7 h-7 text-slate-400 group-hover:text-white transition-colors" />
            </div>
            <span className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors">Home</span>
          </motion.button>
        </Link>
        <motion.button whileHover={{ scale: 1.1 }} className="flex flex-col items-center gap-1 group relative">
          <motion.div 
            initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
            className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-slate-800"
          ></motion.div>
          <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
            <ChartBarIcon className="w-7 h-7 text-green-500" />
          </div>
          <span className="text-xs font-bold text-green-500">Report</span>
        </motion.button>
      </motion.div>

    </div>
  );
}
