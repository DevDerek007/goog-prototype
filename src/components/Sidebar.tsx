"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapIcon, ChartBarIcon, Cog8ToothIcon,
  ArrowLeftEndOnRectangleIcon, CpuChipIcon, MapPinIcon,
  BeakerIcon,
} from "@heroicons/react/24/solid";
import { useGame } from "@/lib/store";
import type { AIStatus } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Realm Map", path: "/dashboard", icon: MapIcon },
  { name: "Lore Factory", path: "/lore", icon: BeakerIcon },
  { name: "Battle Report", path: "/report", icon: ChartBarIcon },
];

const aiStatusLabels: Record<AIStatus, { text: string; color: string }> = {
  idle: { text: "WebGPU Standby", color: "text-slate-400" },
  "loading-model": { text: "Loading Model...", color: "text-amber-400" },
  ready: { text: "Aura Online", color: "text-cyan-400 aura-pulse" },
  generating: { text: "Generating...", color: "text-plasma-400 animate-pulse" },
  "offline-fallback": { text: "Offline Mode", color: "text-cyan-300" },
};

export default function Sidebar({ currentRoute }: { currentRoute: string }) {
  const { state } = useGame();
  const meshPeerCount = state.meshPeers.filter((p) => p.status === "connected").length;
  const aiLabel = aiStatusLabels[state.aiStatus];
  const currentBiome = state.biomes.find(b => b.id === state.currentBiomeId);

  return (
    <div className="hidden lg:flex flex-col w-72 bg-surface-base/90 backdrop-blur-2xl border-r-2 border-indigo-900/50 h-full shrink-0 relative z-40 shadow-[20px_0_60px_rgba(0,0,0,0.6)] font-sans">

      {/* Brand */}
      <div className="p-8 flex items-center gap-4 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-plasma-500" />
        <motion.div
          whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
          className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-500/30 relative overflow-hidden"
        >
          {/* Mini Spiral in Brand Icon */}
          <div className="absolute inset-0 opacity-40 bg-gradient-to-tr from-cyan-500 via-indigo-500 to-plasma-500 animate-shimmer" />
          <span className="text-2xl drop-shadow-md relative z-10">🚀</span>
        </motion.div>
        <div>
          <h1 className="text-white font-black leading-tight tracking-tight text-lg drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">Goog</h1>
          <h2 className="text-cyan-400 font-bold text-[10px] tracking-[0.25em] uppercase drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">
            AI-Powered Learning
          </h2>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-2 flex flex-col gap-2 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const isActive = currentRoute === item.path;
          return (
            <Link key={item.path} href={item.path} className="block w-full">
              <Button
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-12 rounded-xl transition-all ${isActive ? "bg-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.4)] border border-indigo-400 text-white" : "text-slate-400 hover:bg-slate-800/50 hover:text-white"}`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-bold tracking-wide">{item.name}</span>
                {isActive && <div className="w-1.5 h-1.5 bg-cyan-300 rounded-full ml-auto shadow-[0_0_10px_rgba(103,232,249,1)]" />}
              </Button>
            </Link>
          );
        })}

        {/* Current Biome HUD */}
        {currentBiome && (
          <div className="mt-8 border-t border-slate-800/50 pt-6">
            <p className="text-[10px] font-black text-cyan-500/80 uppercase tracking-[0.2em] mb-3 px-2 flex items-center gap-2">
              <MapPinIcon className="w-3 h-3" /> Current Realm
            </p>
            <Card className="border-cyan-500/20 bg-slate-900/60 rounded-2xl relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-indigo-600" />
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">{currentBiome.icon}</span>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight tracking-tight">{currentBiome.name}</p>
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-0.5">
                      {currentBiome.levels.filter(l => l.status === "completed").length}/{currentBiome.levels.length} Cleared
                    </p>
                  </div>
                </div>
                <Progress
                  value={currentBiome.levels.filter(l => l.status === "completed").length}
                  max={currentBiome.levels.length}
                  variant="default"
                  className="h-1.5 bg-slate-950/80 shadow-inner"
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Innovations Status HUD */}
        <div className="mt-6 border-t border-slate-800/50 pt-6 flex flex-col gap-4">
          <p className="text-[10px] font-black text-indigo-400/80 uppercase tracking-[0.2em] mb-1 px-2 flex items-center gap-2">
            <CpuChipIcon className="w-3 h-3" /> System Diagnostics
          </p>
          
          {/* AI Status */}
          <Card className="border-indigo-500/30 bg-slate-900/60 rounded-xl relative overflow-hidden hover:border-indigo-400/50 transition-colors">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-2 h-2 rounded-full ${aiLabel.color.includes('cyan') ? 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]' : 'bg-slate-500'}`} />
                <span className={`font-black text-[10px] uppercase tracking-widest ${aiLabel.color.split(' ')[0]}`}>{aiLabel.text}</span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed uppercase tracking-wider">
                WebGPU/WASM Inference Active
              </p>
            </CardContent>
          </Card>

          {/* Mesh Status */}
          <Card className="border-blue-500/30 bg-slate-900/60 rounded-xl relative overflow-hidden hover:border-blue-400/50 transition-colors">
            <CardContent className="p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-2 h-2 rounded-full ${meshPeerCount > 0 ? "bg-blue-400 animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.8)]" : "bg-slate-600"}`} />
                <span className="text-blue-300 font-black text-[10px] uppercase tracking-widest">{meshPeerCount} Mesh Peers</span>
                <Badge variant="outline" className="text-[8px] px-1 h-3.5 ml-auto border-blue-500/50 text-blue-400 bg-blue-950/50">P2P D-SYNC</Badge>
              </div>
              <p className="text-[10px] text-slate-500 font-medium leading-relaxed uppercase tracking-wider">
                Collaborative Offline Radar
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer Nav */}
      <div className="p-4 border-t-2 border-indigo-900/50 bg-slate-950/50 flex flex-col gap-1 relative z-10">
        <Button variant="ghost" className="w-full justify-start gap-3 text-slate-400 h-10 hover:bg-slate-800 rounded-xl hover:text-white transition-all">
          <Cog8ToothIcon className="w-5 h-5" />
          <span className="text-xs font-bold tracking-wide">Settings</span>
        </Button>
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start gap-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 h-10 rounded-xl transition-all">
            <ArrowLeftEndOnRectangleIcon className="w-5 h-5" />
            <span className="text-xs font-bold tracking-wide">Disconnect</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
