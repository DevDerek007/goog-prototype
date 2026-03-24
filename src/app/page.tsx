"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon, BoltIcon, WifiIcon, SparklesIcon, CpuChipIcon } from "@heroicons/react/24/solid";
import { staggerContainer, fadeInUp, conicSpin } from "@/lib/animations";
import AuraAvatar from "@/components/AuraAvatar";

export default function Landing() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-surface-base overflow-hidden font-sans selection:bg-cyan-400 selection:text-slate-900">

      {/* LEFT SIDE: Copy & Call to Action */}
      <div className="lg:w-[55%] flex flex-col justify-center p-8 lg:p-24 relative z-10">
        
        {/* Decorative Grid Background for Left Side */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
        
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="max-w-2xl mx-auto lg:mx-0 relative z-10">

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 mb-8">
            <span className="bg-indigo-950/60 border border-indigo-400/50 text-indigo-300 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(99,102,241,0.4)] animate-float-fast backdrop-blur-md">
              <BoltIcon className="w-3.5 h-3.5 text-indigo-400" />
              Local-First Web-AI
            </span>
            <span className="bg-blue-950/60 border border-blue-400/50 text-blue-300 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(59,130,246,0.4)] animate-float-fast delay-75 backdrop-blur-md">
              <WifiIcon className="w-3.5 h-3.5 text-blue-400" />
              Offline Mesh Ready
            </span>
            <span className="bg-cyan-950/60 border border-cyan-400/50 text-cyan-300 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)] animate-float-fast delay-150 backdrop-blur-md">
              <CpuChipIcon className="w-3.5 h-3.5 text-cyan-400" />
              WebGPU Powered
            </span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tighter mb-6 drop-shadow-2xl">
            Create. Play.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 animate-pulse">
              Goog.
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg lg:text-xl text-slate-400 leading-relaxed max-w-xl mb-12 font-medium border-l-4 border-indigo-500 pl-4 py-1 bg-gradient-to-r from-indigo-900/20 to-transparent">
            Turn your study materials into epic boss battles. Powered entirely in your browser using WebGPU — no internet required.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-6">
            <Link href="/signin" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white font-black text-lg py-5 px-10 rounded-2xl flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(99,102,241,0.5)] border-b-4 border-indigo-900 transition-all aura-glitch animate-shimmer"
              >
                LAUNCH PROCEDURAL REALM
                <ArrowRightIcon className="w-6 h-6" />
              </motion.button>
            </Link>
            <Link href="/signin">
              <span className="text-indigo-400 font-bold hover:text-white transition-colors uppercase tracking-widest text-sm flex items-center gap-2 cursor-pointer bg-indigo-950/40 px-6 py-4 rounded-xl border border-indigo-900 hover:border-indigo-500 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                Sign In / Sync
              </span>
            </Link>
          </motion.div>

        </motion.div>
      </div>

      {/* RIGHT SIDE: Visual Showcase */}
      <div className="lg:w-[45%] bg-surface-raised relative flex items-center justify-center p-8 lg:p-0 border-l-[3px] border-indigo-500/20 shadow-[-30px_0_80px_rgba(0,0,0,0.6)] overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-30 pointer-events-none" />

        {/* Conic Gradient / Spiral of Knowledge */}
        <motion.div
          {...conicSpin}
          className="absolute w-[150%] h-[150%] lg:w-[200%] lg:h-[200%] rounded-full opacity-40 blur-[120px]"
          style={{ background: "conic-gradient(from 0deg, rgba(6,182,212,0.8), rgba(79,70,229,0.8), rgba(217,70,239,0.8), rgba(6,182,212,0.8))" }}
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Aura the Mascot - Floating */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 3 }}
            transition={{ type: "spring", bounce: 0.6, delay: 0.4 }}
            className="animate-float"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 rounded-full blur-[60px] opacity-50 aura-pulse" />
              <AuraAvatar size="xl" mode="idle" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, type: "spring" }}
            className="bg-slate-900/90 backdrop-blur-2xl border-2 border-indigo-500/50 px-8 py-4 rounded-[2rem] flex items-center gap-4 text-center shadow-[0_10px_40px_rgba(0,0,0,0.5)] mt-12 relative overflow-hidden"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500" />
            <SparklesIcon className="w-8 h-8 text-cyan-400 animate-pulse" />
            <div className="text-left">
              <h3 className="font-black text-white text-lg tracking-tight">Aura the Guide</h3>
              <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mt-0.5">Ready to synthesize logic</p>
            </div>
          </motion.div>
        </div>
      </div>

    </div>
  );
}
