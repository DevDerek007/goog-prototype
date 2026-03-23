"use client";

import { SunIcon, ShieldCheckIcon, FireIcon, SparklesIcon, WifiIcon, TrophyIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { useGame } from "@/lib/store";
import { fastStaggerContainer, scaleIn } from "@/lib/animations";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import StatBadge from "@/components/StatBadge";

const loreIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  SunIcon, ShieldCheckIcon, FireIcon, SparklesIcon,
};

const loreColorMap: Record<string, { bg: string; border: string; text: string }> = {
  indigo: { bg: "bg-indigo-900/40", border: "border-indigo-500/30 hover:border-indigo-400", text: "text-indigo-100" },
  purple: { bg: "bg-purple-900/40", border: "border-purple-500/30 hover:border-purple-400", text: "text-purple-100" },
  blue:   { bg: "bg-blue-900/40",   border: "border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.3)]", text: "text-white" },
  green:  { bg: "bg-green-900/40",  border: "border-green-500/30 hover:border-green-400", text: "text-green-100" },
  yellow: { bg: "bg-yellow-900/40", border: "border-yellow-500/30 hover:border-yellow-400", text: "text-yellow-100" },
};

const loreIconDropShadow: Record<string, string> = {
  SunIcon: "text-yellow-500 drop-shadow-[0_0_15px_rgba(250,204,21,0.6)]",
  ShieldCheckIcon: "text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.6)]",
  FireIcon: "text-blue-400 drop-shadow-[0_0_20px_rgba(96,165,250,0.8)]",
  SparklesIcon: "text-indigo-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.6)]",
};

export default function Report() {
  const { state } = useGame();
  const { profile, meshPeers } = state;
  const totalSeeded = meshPeers.reduce((acc, p) => acc + p.dataSeededMB, 0);

  return (
    <div className="flex h-screen bg-slate-900 overflow-hidden font-sans">
      <Sidebar currentRoute="/report" />

      <main className="flex-1 overflow-y-auto relative isolate pb-24 lg:pb-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none -z-10" />

        {/* Header */}
        <div className="bg-slate-900/80 backdrop-blur-xl border-b border-slate-700 px-8 py-8 flex flex-col md:flex-row md:items-end justify-between gap-4 sticky top-0 z-30 shadow-md">
          <div>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight"
            >
              ASEAN Creator Festival
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-blue-400 font-bold tracking-widest text-sm uppercase mt-2"
            >
              Season 1: Deep Biology
            </motion.p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-green-500/10 border border-green-500/30 px-4 py-2 rounded-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-green-400 font-bold text-xs uppercase tracking-widest">Global Sync Active</span>
            </div>
          </div>
        </div>

        <motion.div
          variants={fastStaggerContainer}
          initial="hidden"
          animate="show"
          className="p-8 max-w-[1400px] mx-auto flex flex-col gap-8"
        >

          {/* Top Row Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Lore Vault — Spans 2 cols */}
            <motion.div
              variants={scaleIn}
              className="lg:col-span-2 bg-slate-800 border-2 border-slate-700 rounded-[2rem] p-8 shadow-xl relative overflow-hidden flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-6 border-b border-slate-700/80 pb-4">
                <h3 className="text-white font-black text-2xl flex items-center gap-3">
                  <SparklesIcon className="w-8 h-8 text-indigo-400" /> The Lore Vault
                </h3>
                <span className="bg-indigo-900/50 text-indigo-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Storage: Local Mesh
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 flex-1">
                {profile.loreFragments.map((fragment) => {
                  const Icon = loreIconMap[fragment.iconName] || SparklesIcon;
                  const colors = loreColorMap[fragment.color] || loreColorMap.indigo;
                  const iconStyle = loreIconDropShadow[fragment.iconName] || "text-indigo-400";

                  return (
                    <motion.div
                      key={fragment.id}
                      whileHover={{ scale: 1.05 }}
                      className={`${colors.bg} border-2 ${colors.border} rounded-2xl p-4 flex flex-col items-center justify-center gap-3 aspect-square group cursor-pointer shadow-inner transition-colors relative`}
                    >
                      <Icon className={`w-10 h-10 ${iconStyle} group-hover:scale-110 transition-transform`} />
                      <span className={`text-xs text-center font-bold ${colors.text} leading-tight`}>
                        {fragment.name}
                        <span className="text-[10px] text-slate-400 font-medium font-mono block mt-1">
                          ID: #{fragment.id.slice(-5)}
                        </span>
                      </span>
                    </motion.div>
                  );
                })}

                {/* Empty slots */}
                {Array.from({ length: Math.max(0, 5 - profile.loreFragments.length) }).map((_, i) => (
                  <div key={`empty-${i}`} className="border-2 border-dashed border-slate-700 bg-slate-800/50 rounded-2xl flex items-center justify-center aspect-square">
                    <span className="text-4xl text-slate-600 font-black opacity-30">+</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Streak & Milestone */}
            <div className="flex flex-col gap-6">
              <StatBadge
                icon={<FireIcon className="w-10 h-10 text-orange-500 drop-shadow-[0_0_15px_rgba(249,115,22,0.8)]" />}
                value={profile.streak}
                label="Day Streak"
                accentColor="orange"
              />
              <StatBadge
                icon={<TrophyIcon className="w-10 h-10 text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.8)]" />}
                value={profile.xp.toLocaleString()}
                label="XP Synthesized"
                accentColor="yellow"
              />
            </div>
          </div>

          {/* Bottom Row Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">

            {/* Chart */}
            <motion.div variants={scaleIn} className="bg-slate-800 border-2 border-slate-700 rounded-[2rem] p-8 shadow-lg relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-blue-500 rounded-full blur-[100px] opacity-10 pointer-events-none" />

              <div className="flex justify-between items-center mb-8">
                <h3 className="text-white font-black text-xl">Bosses Purified (Activity)</h3>
                <span className="bg-slate-700 text-slate-300 font-bold px-3 py-1 rounded-md text-sm">This Week</span>
              </div>

              <div className="flex items-end justify-between h-48 gap-4 flex-1">
                {[30, 50, 40, 70, 90, 60, 100].map((height, i) => (
                  <div key={i} className="flex flex-col items-center gap-3 flex-1 group h-full">
                    <div className="w-full max-w-[48px] bg-slate-900/50 border border-slate-800 rounded-t-2xl h-full flex items-end justify-center relative overflow-hidden">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 1, type: "spring", delay: 0.3 + i * 0.1 }}
                        className={`w-full rounded-t-2xl transition-colors ${
                          height === 100
                            ? "bg-gradient-to-t from-blue-500 to-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.5)]"
                            : "bg-slate-700 group-hover:bg-slate-600"
                        }`}
                      />
                    </div>
                    <span className="text-sm font-bold text-slate-500 uppercase">{"SMTWTFS"[i]}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Community Stats */}
            <motion.div variants={scaleIn} className="bg-slate-800 border-2 border-slate-700 rounded-[2rem] p-8 flex flex-col justify-center gap-8 shadow-lg">

              <div className="flex flex-col gap-2">
                <h3 className="text-slate-400 font-bold tracking-widest uppercase text-xs">Community Impact</h3>
                <div className="flex justify-between items-end group bg-slate-900 border border-slate-700 p-6 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-indigo-500/20 border border-indigo-500/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <WifiIcon className="w-7 h-7 text-indigo-400" />
                    </div>
                    <div>
                      <span className="text-white font-black text-2xl group-hover:text-indigo-300 transition-colors">Mesh Shared</span>
                      <p className="text-slate-400 text-sm font-medium">Data seeded to local peers</p>
                    </div>
                  </div>
                  <span className="text-white font-black text-4xl text-indigo-400 mb-1">
                    {(totalSeeded / 1024).toFixed(1)} <span className="text-lg text-indigo-600">GB</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-slate-400 font-bold tracking-widest uppercase text-xs">Combat Efficiency</h3>
                <div className="flex justify-between items-end group bg-slate-900 border border-slate-700 p-6 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-500/20 border border-blue-500/50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <ShieldCheckIcon className="w-7 h-7 text-blue-500" />
                    </div>
                    <div>
                      <span className="text-white font-black text-2xl group-hover:text-blue-300 transition-colors">Boss Survival</span>
                      <p className="text-slate-400 text-sm font-medium">Average logic purification rate</p>
                    </div>
                  </div>
                  <span className="text-white font-black text-4xl mb-1">88<span className="text-lg text-slate-500">%</span></span>
                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </main>

      <MobileNav currentRoute="/report" />
    </div>
  );
}
