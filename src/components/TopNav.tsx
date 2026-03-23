"use client";

import { motion } from "framer-motion";
import { BellIcon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";

interface TopNavProps {
  profile: {
    alias: string;
    title: string;
    avatarUrl: string;
  };
  className?: string;
}

export default function TopNav({ profile, className = "" }: TopNavProps) {
  return (
    <div className={`sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 px-8 py-4 flex items-center justify-between shadow-sm ${className}`}>
      <div className="flex items-center bg-slate-800 rounded-full px-4 py-2 w-full max-w-md border border-slate-700 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
        <MagnifyingGlassIcon className="w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search Lore Fragments & Raids..."
          className="bg-transparent border-none outline-none text-white text-sm ml-3 w-full placeholder:text-slate-500 font-medium"
        />
      </div>

      <div className="flex items-center gap-6">
        <motion.div whileHover={{ scale: 1.1, rotate: 15 }} className="relative cursor-pointer">
          <BellIcon className="w-6 h-6 text-slate-400 hover:text-white transition-colors" />
          <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-slate-900 rounded-full" />
        </motion.div>

        <div className="h-8 w-px bg-slate-700" />

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white leading-tight group-hover:text-indigo-300 transition-colors">
              {profile.alias}
            </p>
            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">
              {profile.title}
            </p>
          </div>
          <div className="w-10 h-10 bg-slate-800 border-2 border-slate-600 rounded-full overflow-hidden">
            <img src={profile.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
