"use client";

import Link from "next/link";
import { UserCircleIcon, Cog8ToothIcon, PlusIcon, DocumentTextIcon, ChartBarIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

export default function Dashboard() {
  const containerVars: any = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVars: any = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 pb-24">
      
      {/* Top Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full p-6 flex items-center justify-between bg-slate-800/90 backdrop-blur-md border-b border-slate-700 sticky top-0 z-20 shadow-md"
      >
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center border-b-[3px] border-green-700 shadow-lg"
          >
            <span className="font-black text-xl text-white">D</span>
          </motion.div>
          <div>
            <h2 className="text-white font-bold text-lg leading-tight">Derek</h2>
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-green-400 text-xs font-bold uppercase tracking-wider items-center gap-1">Lvl 12 Scholar</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-inner"
          >
            <div className="w-4 h-4 rounded-full bg-yellow-500 animate-pulse"></div>
            <span className="text-yellow-500 font-bold text-sm">450</span>
          </motion.div>
          <motion.button 
            whileHover={{ rotate: 90 }}
            className="w-10 h-10 bg-slate-700 rounded-xl flex items-center justify-center hover:bg-slate-600 transition-colors"
          >
            <Cog8ToothIcon className="w-6 h-6 text-slate-300" />
          </motion.button>
        </div>
      </motion.div>

      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="show"
        className="p-6 flex flex-col gap-8"
      >
        
        {/* Call to Action: Upload Material */}
        <motion.section variants={itemVars}>
          <h3 className="text-xl font-bold text-white mb-4">Start a New Quest</h3>
          <motion.div 
            whileHover={{ scale: 1.02, backgroundColor: "rgb(30 41 59)", borderColor: "#22C55E", boxShadow: "0 10px 25px -5px rgba(34,197,94,0.15)" }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-dashed border-4 border-dashed border-slate-700 bg-slate-800/50 rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer group"
          >
            <motion.div 
              whileHover={{ rotate: 90 }}
              className="w-16 h-16 bg-slate-700 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors shadow-lg"
            >
              <PlusIcon className="w-8 h-8 text-white" />
            </motion.div>
            <h4 className="text-white font-bold text-lg mb-1 group-hover:text-green-400 transition-colors">Upload Study Material</h4>
            <p className="text-slate-400 text-sm font-medium">PDF, Word, or Text Files</p>
          </motion.div>
        </motion.section>

        {/* Current Active Quests */}
        <motion.section variants={itemVars}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">Active Quests</h3>
            <motion.span whileHover={{ scale: 1.05 }} className="text-sm font-bold text-blue-400 hover:text-blue-300 cursor-pointer">View All</motion.span>
          </div>
          
          <div className="flex flex-col gap-4">
            
            <Link href="/quest">
              <motion.div 
                whileHover={{ scale: 1.02, translateX: 5, borderColor: "#3B82F6", boxShadow: "0 4px 20px -5px rgba(59,130,246,0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="bg-slate-800 border-2 border-slate-700/80 rounded-3xl p-5 transition-all flex items-center justify-between group overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center border-b-4 border-blue-700 shadow-md">
                    <DocumentTextIcon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg leading-tight group-hover:text-blue-300 transition-colors">Biology Chapter 4</h4>
                    <p className="text-slate-400 text-sm font-medium">Cellular Respiration</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 relative z-10">
                  <span className="text-green-400 font-bold text-sm">60% Complete</span>
                  <div className="w-20 h-3 bg-slate-900 rounded-full overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "60%" }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            </Link>

          </div>
        </motion.section>

      </motion.div>

      {/* Bottom Navigation */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-slate-800/90 backdrop-blur-lg border-t border-slate-700 p-4 pb-8 flex items-center justify-around z-30 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]"
      >
        <motion.button whileHover={{ scale: 1.1 }} className="flex flex-col items-center gap-1 group">
          <div className="w-12 h-12 bg-green-500/20 rounded-2xl flex items-center justify-center">
            <UserCircleIcon className="w-7 h-7 text-green-500" />
          </div>
          <span className="text-xs font-bold text-green-500">Home</span>
        </motion.button>
        <Link href="/report">
          <motion.button whileHover={{ scale: 1.1 }} className="flex flex-col items-center gap-1 group">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center group-hover:bg-slate-700 transition-colors">
              <ChartBarIcon className="w-7 h-7 text-slate-400 group-hover:text-white transition-colors" />
            </div>
            <span className="text-xs font-bold text-slate-400 group-hover:text-white transition-colors">Report</span>
          </motion.button>
        </Link>
      </motion.div>

    </div>
  );
}
