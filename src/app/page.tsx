"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  // Stagger variants for the content
  const containerVars: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVars: any = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-slate-900 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] overflow-hidden relative">
      
      {/* Decorative floating elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], scale: [1, 1.05, 1] }} 
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 left-8 w-16 h-16 bg-yellow-500 rounded-full blur-2xl opacity-30"
      />
      <motion.div 
        animate={{ y: [0, 25, 0], scale: [1, 1.1, 1] }} 
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-32 right-8 w-24 h-24 bg-blue-500 rounded-full blur-2xl opacity-30"
      />

      <motion.div 
        variants={containerVars}
        initial="hidden"
        animate="show"
        className="flex-1 flex flex-col items-center justify-center w-full z-10"
      >
        
        {/* Placeholder Mascot / Logo */}
        <motion.div 
          variants={itemVars}
          whileHover={{ rotate: 15, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
          className="mb-8 cursor-pointer"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-[2rem] rotate-12 flex items-center justify-center border-b-8 border-green-700 shadow-2xl relative"
          >
            <div className="absolute inset-0 bg-white/20 rounded-[2rem] backdrop-blur-sm -z-10"></div>
            <span className="text-6xl font-black text-white -rotate-12 drop-shadow-md">G!</span>
          </motion.div>
        </motion.div>

        <motion.h1 
          variants={itemVars}
          className="text-6xl font-black mb-4 text-white drop-shadow-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-500"
        >
          Goog
        </motion.h1>
        
        <motion.p 
          variants={itemVars}
          className="text-xl text-slate-300 font-medium mb-12 max-w-[280px] leading-relaxed"
        >
          Conquer your subjects. Level up your brain.
        </motion.p>

      </motion.div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 20 }}
        className="w-full flex flex-col gap-4 z-10 pb-12"
      >
        <Link href="/signin" className="w-full block">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98, translateY: 4 }}
            className="w-full bg-gradient-to-b from-green-400 to-green-500 text-white font-black text-xl py-5 px-8 rounded-2xl border-b-[6px] border-green-700 active:border-b-0 active:translate-y-[6px] transition-all focus:outline-none focus:ring-4 focus:ring-green-500/50 shadow-xl shadow-green-900/20"
          >
            GET STARTED
          </motion.button>
        </Link>
        <Link href="/signin" className="w-full block">
          <motion.button 
            whileHover={{ scale: 1.02, backgroundColor: "rgb(51 65 85)" }}
            whileTap={{ scale: 0.98, translateY: 4 }}
            className="w-full bg-slate-800 text-green-400 font-bold text-lg py-5 px-8 rounded-2xl border-b-[6px] border-slate-950 active:border-b-0 active:translate-y-[6px] transition-all focus:outline-none shadow-lg"
          >
            I ALREADY HAVE AN ACCOUNT
          </motion.button>
        </Link>
      </motion.div>

    </div>
  );
}
