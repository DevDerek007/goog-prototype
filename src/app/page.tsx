"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon, BoltIcon, WifiIcon, SparklesIcon, CpuChipIcon } from "@heroicons/react/24/solid";
import { staggerContainer, fadeInUp, conicSpin } from "@/lib/animations";
import AuraAvatar from "@/components/AuraAvatar";

export default function Landing() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-900 overflow-hidden font-sans">

      {/* LEFT SIDE: Copy & Call to Action */}
      <div className="lg:w-[55%] flex flex-col justify-center p-8 lg:p-24 relative z-10">
        <motion.div variants={staggerContainer} initial="hidden" animate="show" className="max-w-2xl mx-auto lg:mx-0">

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 mb-8">
            <span className="bg-indigo-900/40 border border-indigo-500 text-indigo-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-2 shadow-[0_0_10px_rgba(99,102,241,0.2)]">
              <BoltIcon className="w-4 h-4 text-indigo-400" />
              Local-First Web-AI
            </span>
            <span className="bg-blue-900/40 border border-blue-500 text-blue-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-2 shadow-[0_0_10px_rgba(59,130,246,0.2)]">
              <WifiIcon className="w-4 h-4 text-blue-400" />
              Offline Mesh Ready
            </span>
            <span className="bg-green-900/40 border border-green-500 text-green-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-2 shadow-[0_0_10px_rgba(34,197,94,0.2)]">
              <CpuChipIcon className="w-4 h-4 text-green-400" />
              WebGPU Powered
            </span>
          </motion.div>

          <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-8">
            Create. Play.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500">
              Ascendant Learning.
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg lg:text-xl text-slate-400 leading-relaxed max-w-xl mb-12 font-medium">
            Turn your study materials into epic boss battles. Powered entirely in your browser using WebGPU — no internet required. Join the ASEAN Creator Festival today.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-6">
            <Link href="/signin" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99,102,241,0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 text-white font-black text-lg py-5 px-10 rounded-2xl flex items-center justify-center gap-3 shadow-2xl transition-all"
              >
                LAUNCH PROCEDURAL REALM
                <ArrowRightIcon className="w-6 h-6" />
              </motion.button>
            </Link>
            <Link href="/signin">
              <span className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors uppercase tracking-widest text-sm flex items-center gap-2 cursor-pointer">
                Sign In
              </span>
            </Link>
          </motion.div>

        </motion.div>
      </div>

      {/* RIGHT SIDE: Visual Showcase */}
      <div className="lg:w-[45%] bg-slate-800 relative flex items-center justify-center p-8 lg:p-0 border-l border-slate-700/50 shadow-[-20px_0_50px_rgba(0,0,0,0.3)]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />

        {/* Conic Gradient / Spiral of Knowledge */}
        <motion.div
          {...conicSpin}
          className="absolute w-[120%] h-[120%] lg:w-[150%] lg:h-[150%] rounded-full opacity-30 blur-[100px]"
          style={{ background: "conic-gradient(from 0deg, #3B82F6, #4F46E5, #A855F7, #3B82F6)" }}
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Aura the Mascot */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 3 }}
            transition={{ type: "spring", bounce: 0.6, delay: 0.4 }}
          >
            <AuraAvatar size="xl" mode="idle" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-slate-900/80 backdrop-blur-xl border border-slate-700 px-8 py-4 rounded-3xl flex items-center gap-4 text-center shadow-xl mt-8"
          >
            <SparklesIcon className="w-8 h-8 text-yellow-400" />
            <div>
              <h3 className="font-bold text-white text-lg">Aura the Guide</h3>
              <p className="text-indigo-300 text-sm font-medium">Ready to synthesize logic.</p>
            </div>
          </motion.div>
        </div>
      </div>

    </div>
  );
}
