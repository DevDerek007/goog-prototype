"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRightIcon, ChevronLeftIcon, FingerPrintIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { slowSpin, reverseSpin } from "@/lib/animations";
import AuraAvatar from "@/components/AuraAvatar";

export default function SignIn() {
  const [method, setMethod] = useState<"username" | "passkey">("username");

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 lg:p-12 relative overflow-hidden font-sans">

      {/* Ambient Background Effects */}
      <motion.div {...slowSpin(40)} className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <motion.div {...reverseSpin(50)} className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Wide Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-full max-w-6xl bg-slate-800/90 backdrop-blur-2xl border border-slate-700 rounded-[2rem] lg:rounded-[3rem] flex flex-col lg:flex-row overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.5)] z-10"
      >

        {/* Left Side: Lore/Mascot (Desktop only) */}
        <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative items-center justify-center p-16 border-r border-slate-700/50">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-mamba.png')] opacity-30 pointer-events-none" />

          <div className="relative z-10 text-center flex flex-col items-center">
            <AuraAvatar size="lg" mode="bounce" withGradient className="mb-8 rotate-3" />
            <h2 className="text-4xl font-black text-white mb-4 leading-tight">
              Return to the<br /><span className="text-indigo-400">Festival</span>
            </h2>
            <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">
              Your Mesh peers and offline Lore Fragments are securely waiting. Awaken Aura to continue building your realm.
            </p>
          </div>
        </div>

        {/* Right Side: Sign In Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-20 flex flex-col justify-center">

          {/* Mobile Back Button */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <Link href="/">
              <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center text-slate-300">
                <ChevronLeftIcon className="w-5 h-5" />
              </div>
            </Link>
            <img src="/Goog_Logo/Goog - logo.jpg" alt="Goog Logo" className="w-8 h-8 object-contain" />
          </div>

          {/* Desktop Back Button */}
          <div className="hidden lg:flex mb-8">
            <Link href="/">
              <span className="text-slate-400 hover:text-white transition-colors font-bold text-sm flex items-center gap-2">
                <ChevronLeftIcon className="w-4 h-4" /> Return Home
              </span>
            </Link>
          </div>

          <h1 className="text-3xl lg:text-4xl font-black text-white mb-2">Welcome back.</h1>
          <p className="text-slate-400 text-lg mb-8 font-medium">Continue your local-first quest.</p>

          {/* Tabs */}
          <div className="flex bg-slate-900 p-1.5 rounded-2xl mb-8 border border-slate-700">
            <button
              onClick={() => setMethod("username")}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                method === "username" ? "bg-slate-700 text-white shadow-md" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Username
            </button>
            <button
              onClick={() => setMethod("passkey")}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                method === "passkey" ? "bg-indigo-600 text-white shadow-md" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Passkey (Mesh)
            </button>
          </div>

          {method === "username" ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Creator Alias</label>
                <input
                  type="text"
                  placeholder="e.g. AuraFan99"
                  className="w-full bg-slate-900 border-2 border-slate-700 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600 text-lg"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Passcode</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-slate-900 border-2 border-slate-700 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder:text-slate-600 text-lg"
                />
              </div>

              <Link href="/dashboard" className="mt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black text-lg py-5 rounded-2xl shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-2"
                >
                  ENTER REALM <ArrowRightIcon className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col items-center justify-center py-8">
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
                className="w-24 h-24 bg-slate-900 border-2 border-indigo-500 rounded-full flex items-center justify-center mb-6 cursor-pointer shadow-lg shadow-indigo-500/20"
              >
                <FingerPrintIcon className="w-12 h-12 text-indigo-400" />
              </motion.div>
              <h3 className="text-white font-bold text-lg mb-2">Use Device Passkey</h3>
              <p className="text-slate-400 text-sm text-center max-w-xs font-medium">
                Verify natively using your local device. Perfect for offline Mesh mode.
              </p>

              <Link href="/dashboard" className="w-full mt-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-slate-700 hover:bg-slate-600 border border-slate-600 text-white font-black text-lg py-5 rounded-2xl transition-all"
                >
                  SCAN FINGERPRINT
                </motion.button>
              </Link>
            </motion.div>
          )}

        </div>
      </motion.div>
    </div>
  );
}
