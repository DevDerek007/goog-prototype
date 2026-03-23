"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

export default function SignIn() {
  return (
    <div className="flex flex-col min-h-screen p-8 bg-slate-900 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] overflow-hidden relative">
      
      {/* Top Bar */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="w-full flex items-center justify-between mb-12 z-20"
      >
        <Link href="/">
          <motion.button 
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9, translateY: 4 }}
            className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center border-b-[4px] border-slate-950 active:border-b-0 active:translate-y-[4px] hover:bg-slate-700 transition-colors shadow-lg"
          >
            <ArrowLeftIcon className="w-6 h-6 text-slate-400" />
          </motion.button>
        </Link>
        <div className="flex-1"></div>
      </motion.div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm mx-auto z-10">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black mb-2 text-white text-center drop-shadow-lg"
        >
          Welcome back!
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 font-medium text-center mb-8"
        >
          Ready to continue your quest?
        </motion.p>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          className="w-full bg-slate-800/80 backdrop-blur-xl p-6 rounded-[2rem] border border-slate-600/50 shadow-2xl shadow-slate-900 flex flex-col gap-6"
        >
          
          <Link href="/dashboard" className="w-full block">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98, translateY: 4 }}
              className="w-full bg-white text-slate-900 font-bold text-lg py-4 px-6 rounded-2xl border-b-[4px] border-slate-300 active:border-b-0 active:translate-y-[4px] transition-colors hover:bg-slate-100 flex items-center justify-center gap-3 shadow-sm"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-1 7.28-2.69l-3.57-2.77c-.99.69-2.26 1.1-3.71 1.1-2.86 0-5.29-1.93-6.16-4.53H2.13v2.85C3.97 20.63 7.69 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.11c-.22-.69-.35-1.43-.35-2.11s.13-1.42.35-2.11V7.04H2.13C1.43 8.44 1 10.15 1 12s.43 3.56 1.13 4.96l3.71-2.85z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.69 1 3.97 3.37 2.13 7.04l3.71 2.85c.87-2.6 3.3-4.51 6.16-4.51z" />
              </svg>
              Continue with Google
            </motion.button>
          </Link>

          <div className="flex items-center gap-4 my-1 opacity-50">
            <div className="flex-1 h-px bg-slate-500"></div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-slate-500"></div>
          </div>

          <div className="flex flex-col gap-4">
            <motion.input 
              whileFocus={{ scale: 1.02, borderColor: "#22C55E", boxShadow: "0 0 15px rgba(34,197,94,0.3)" }}
              type="email" 
              placeholder="Username or Email" 
              className="w-full bg-slate-900 border-2 border-slate-700 text-white rounded-2xl px-5 py-4 font-medium focus:outline-none transition-all placeholder:text-slate-500"
            />
            <motion.input 
              whileFocus={{ scale: 1.02, borderColor: "#22C55E", boxShadow: "0 0 15px rgba(34,197,94,0.3)" }}
              type="password" 
              placeholder="Password" 
              className="w-full bg-slate-900 border-2 border-slate-700 text-white rounded-2xl px-5 py-4 font-medium focus:outline-none transition-all placeholder:text-slate-500"
            />
            <Link href="/dashboard" className="w-full block mt-3">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98, translateY: 5 }}
                className="w-full bg-gradient-to-b from-blue-400 to-blue-500 text-white font-black text-xl py-4 px-8 rounded-2xl border-b-[5px] border-blue-700 active:border-b-0 active:translate-y-[5px] transition-all shadow-xl shadow-blue-900/30"
              >
                LOG IN
              </motion.button>
            </Link>
          </div>

        </motion.div>
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 bg-green-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
    </div>
  );
}
