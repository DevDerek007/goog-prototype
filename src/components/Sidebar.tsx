"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapIcon, ChartBarIcon, Cog8ToothIcon,
  ArrowLeftEndOnRectangleIcon, CpuChipIcon, MapPinIcon,
} from "@heroicons/react/24/solid";
import { useGame } from "@/lib/store";
import type { AIStatus } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Realm Map", path: "/dashboard", icon: MapIcon },
  { name: "Battle Report", path: "/report", icon: ChartBarIcon },
];

const aiStatusLabels: Record<AIStatus, { text: string; color: string }> = {
  idle: { text: "WebGPU Standby", color: "text-slate-400" },
  "loading-model": { text: "Loading Model...", color: "text-yellow-400" },
  ready: { text: "Aura Online", color: "text-green-400" },
  generating: { text: "Generating...", color: "text-indigo-400" },
  "offline-fallback": { text: "Offline Mode", color: "text-blue-400" },
};

export default function Sidebar({ currentRoute }: { currentRoute: string }) {
  const { state } = useGame();
  const meshPeerCount = state.meshPeers.filter((p) => p.status === "connected").length;
  const aiLabel = aiStatusLabels[state.aiStatus];
  const currentBiome = state.biomes.find(b => b.id === state.currentBiomeId);

  return (
    <div className="hidden lg:flex flex-col w-72 bg-slate-950/95 backdrop-blur-xl border-r border-slate-800/50 h-full shrink-0 relative z-40 shadow-[20px_0_60px_rgba(0,0,0,0.4)]">

      {/* Brand */}
      <div className="p-8 flex items-center gap-4">
        <motion.div
          whileHover={{ rotate: [0, -5, 5, 0] }}
          className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)] border-b-[3px] border-indigo-800"
        >
          <span className="text-2xl drop-shadow-md">🦍</span>
        </motion.div>
        <div>
          <h1 className="text-white font-black leading-tight tracking-tight text-lg">Ascendant</h1>
          <h2 className="text-blue-400 font-bold text-sm tracking-[0.2em] uppercase">Learning</h2>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-4 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = currentRoute === item.path;
          return (
            <Link key={item.path} href={item.path} className="block w-full">
              <Button
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start gap-3 h-12 ${isActive ? "" : "text-slate-400"}`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
                {isActive && <div className="w-1.5 h-1.5 bg-white rounded-full ml-auto" />}
              </Button>
            </Link>
          );
        })}

        {/* Current Biome */}
        {currentBiome && (
          <div className="mt-6">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3 px-2">Current Realm</p>
            <Card className="border-indigo-500/20 bg-indigo-950/20">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xl">{currentBiome.icon}</span>
                  <div>
                    <p className="text-white font-bold text-sm">{currentBiome.name}</p>
                    <p className="text-slate-500 text-[10px] font-medium">
                      {currentBiome.levels.filter(l => l.status === "completed").length}/{currentBiome.levels.length} explored
                    </p>
                  </div>
                </div>
                <Progress
                  value={currentBiome.levels.filter(l => l.status === "completed").length}
                  max={currentBiome.levels.length}
                  variant="default"
                  className="h-1.5"
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Hero Summary */}
        <div className="mt-4">
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3 px-2">Hero</p>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-900/40 border-2 border-indigo-500 rounded-xl flex items-center justify-center text-xl">
                {state.hero.icon}
              </div>
              <div>
                <p className="text-white font-bold text-sm">{state.profile.alias}</p>
                <p className="text-slate-500 text-[10px] font-medium flex items-center gap-1">
                  <MapPinIcon className="w-3 h-3" />
                  Lvl {state.hero.level} — {state.profile.xp.toLocaleString()} XP
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Status */}
        <div className="mt-4">
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3 px-2">Aura Engine</p>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <CpuChipIcon className={`w-4 h-4 ${aiLabel.color}`} />
                <span className={`${aiLabel.color} font-bold text-xs`}>{aiLabel.text}</span>
              </div>
              <p className="text-[10px] text-slate-600 font-medium">Local WebGPU inference engine</p>
            </CardContent>
          </Card>
        </div>

        {/* Mesh Status */}
        <div className="mt-4">
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3 px-2">Offline Mesh</p>
          <Card className="border-blue-500/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-blue-300 font-bold text-xs">{meshPeerCount} Peers</span>
                <Badge variant="outline" className="text-[9px] ml-auto">Active</Badge>
              </div>
              <p className="text-[10px] text-slate-600 font-medium">Local-first sync active</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer Nav */}
      <div className="p-4 border-t border-slate-800/50 flex flex-col gap-1">
        <Button variant="ghost" className="w-full justify-start gap-3 text-slate-500 h-10">
          <Cog8ToothIcon className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </Button>
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start gap-3 text-red-500/60 hover:text-red-400 h-10">
            <ArrowLeftEndOnRectangleIcon className="w-5 h-5" />
            <span className="text-sm">Disconnect</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
