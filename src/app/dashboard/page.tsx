"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapIcon, TrophyIcon, SparklesIcon } from "@heroicons/react/24/solid";
import { useGame } from "@/lib/store";
import LevelNode from "@/components/LevelNode";
import LevelModal from "@/components/LevelModal";
import AuraAvatar from "@/components/AuraAvatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
  const router = useRouter();
  const { state, dispatch } = useGame();
  const currentBiome = state.biomes.find((b) => b.id === state.currentBiomeId);
  const selectedLevel = currentBiome?.levels.find((l) => l.id === state.selectedLevelId);

  const handleSelectLevel = useCallback(
    (levelId: string) => dispatch({ type: "SELECT_LEVEL", levelId }),
    [dispatch]
  );
  const handleCloseModal = useCallback(
    () => dispatch({ type: "CLOSE_LEVEL_MODAL" }),
    [dispatch]
  );
  const handleStartBattle = useCallback(
    (levelId: string) => {
      dispatch({ type: "START_BATTLE", levelId });
      router.push("/quest");
    },
    [dispatch, router]
  );

  if (!currentBiome) return null;

  const completedCount = currentBiome.levels.filter((l) => l.status === "completed").length;
  const totalCount = currentBiome.levels.length;

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-surface-base overflow-hidden font-sans selection:bg-cyan-400 selection:text-slate-900">
      <Sidebar currentRoute="/dashboard" />
      {/* ─── LEFT: DUNGEON MAP ─── */}
      <div className="flex-1 relative overflow-hidden">
        {/* Animated BG layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-base via-indigo-950/20 to-surface-base" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-30 pointer-events-none" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Top Header */}
        <div className="absolute top-0 left-0 right-0 z-20 p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_30px_rgba(99,102,241,0.3)] border-b-4 border-indigo-800"
            >
              {currentBiome.icon}
            </motion.div>
            <div>
              <h1 className="text-white font-black text-2xl lg:text-3xl tracking-tight">{currentBiome.name}</h1>
              <p className="text-indigo-400/60 text-xs font-bold uppercase tracking-[0.2em]">{currentBiome.subtitle}</p>
            </div>
          </div>

          <Badge variant="glow" className="px-5 py-2.5">
            <MapIcon className="w-4 h-4 mr-1" />
            <span className="font-black">{completedCount}/{totalCount}</span>
            <span className="text-slate-500 ml-1.5">Explored</span>
          </Badge>
        </div>

        {/* SVG Path Connections */}
        <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="completed-path" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>
          {currentBiome.levels.map((level) =>
            level.connectsTo.map((targetId) => {
              const target = currentBiome.levels.find((l) => l.id === targetId);
              if (!target) return null;
              const isRevealed = level.status !== "locked" || target.status !== "locked";
              const isCompleted = level.status === "completed" && target.status !== "locked";
              return (
                <line
                  key={`${level.id}-${targetId}`}
                  x1={`${level.x}%`} y1={`${level.y}%`}
                  x2={`${target.x}%`} y2={`${target.y}%`}
                  stroke={isCompleted ? "url(#completed-path)" : isRevealed ? "#334155" : "#1e293b"}
                  strokeWidth={isCompleted ? 5 : isRevealed ? 2.5 : 1}
                  strokeDasharray={isCompleted ? "0" : "10 6"}
                  filter={isCompleted ? "url(#glow)" : ""}
                  className={`transition-all duration-700 ${isCompleted ? 'animate-pulse' : ''}`}
                />
              );
            })
          )}
        </svg>

        {/* Level Nodes */}
        <div className="absolute inset-0 z-10">
          {currentBiome.levels.map((node) => (
            <LevelNode key={node.id} node={node} onSelect={handleSelectLevel} />
          ))}
        </div>

        {/* Bottom Biome Selector */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
          <div className="flex items-center gap-3 justify-center">
            {state.biomes.map((biome) => (
              <Tooltip key={biome.id} content={biome.isUnlocked ? biome.subtitle : "Locked 🔒"}>
                <Button
                  variant={biome.id === state.currentBiomeId ? "default" : biome.isUnlocked ? "outline" : "ghost"}
                  size="default"
                  onClick={() => biome.isUnlocked && dispatch({ type: "SET_BIOME", biomeId: biome.id })}
                  disabled={!biome.isUnlocked}
                  className={`gap-2 ${!biome.isUnlocked ? "opacity-30" : ""}`}
                >
                  <span className="text-lg">{biome.icon}</span>
                  <span className="hidden lg:inline">{biome.name}</span>
                  {!biome.isUnlocked && <span className="text-xs">🔒</span>}
                </Button>
              </Tooltip>
            ))}
          </div>
        </div>
      </div>

      {/* ─── RIGHT: HERO PANEL ─── */}
      <div className="hidden lg:flex w-[380px] bg-surface-base/95 backdrop-blur-2xl border-l-2 border-indigo-900/50 flex-col p-6 overflow-y-auto shrink-0 shadow-[-20px_0_60px_rgba(0,0,0,0.6)]">
        {/* Hero Card */}
        <Card className="mb-6 border-cyan-500/30 bg-gradient-to-br from-indigo-950/80 to-surface-base relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 pointer-events-none" />
          <CardContent className="p-5 relative z-10">
            <div className="flex items-center gap-4 mb-5">
              <motion.div
                whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
                className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded-2xl flex items-center justify-center text-3xl border border-cyan-300/50 shadow-[0_0_30px_rgba(6,182,212,0.4)]"
              >
                {state.hero.icon.startsWith("/") ? (
                  <img src={state.hero.icon} alt="Hero" className="w-10 h-10 object-contain rounded-lg" />
                ) : (
                  state.hero.icon
                )}
              </motion.div>
              <div>
                <h3 className="text-white font-black text-lg drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">{state.profile.alias}</h3>
                <Badge className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30">Lvl {state.hero.level} {state.hero.name}</Badge>
              </div>
            </div>

            {/* HP */}
            <div className="mb-3">
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1.5">
                <span className="text-plasma-400 drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">❤️ HP</span>
                <span className="text-slate-400">{state.hero.currentHP}/{state.hero.maxHP}</span>
              </div>
              <Progress value={state.hero.currentHP} max={state.hero.maxHP} variant="health" className="shadow-inner" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <Card className="p-3 text-center border-yellow-500/30 bg-yellow-500/5 hover:bg-yellow-500/10 transition-colors">
                <span className="text-yellow-400 text-xs drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]">⭐</span>
                <p className="text-white font-black text-sm">{state.profile.xp.toLocaleString()}</p>
                <p className="text-yellow-500/70 text-[9px] font-black uppercase tracking-wider">XP</p>
              </Card>
              <Card className="p-3 text-center border-plasma-500/30 bg-plasma-500/5 hover:bg-plasma-500/10 transition-colors">
                <span className="text-plasma-400 text-xs drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">⚔️</span>
                <p className="text-white font-black text-sm">{state.hero.attack}</p>
                <p className="text-plasma-500/70 text-[9px] font-black uppercase tracking-wider">ATK</p>
              </Card>
              <Card className="p-3 text-center border-cyan-500/30 bg-cyan-500/5 hover:bg-cyan-500/10 transition-colors">
                <span className="text-cyan-400 text-xs drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">📜</span>
                <p className="text-white font-black text-sm">{state.profile.loreFragments.length}</p>
                <p className="text-cyan-500/70 text-[9px] font-black uppercase tracking-wider">Lore</p>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* XP Progress */}
        <Card className="mb-6 border-surface-border bg-slate-900/60">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrophyIcon className="w-5 h-5 text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]" />
                <span className="text-white font-black text-sm tracking-wide">Level Route</span>
              </div>
              <span className="text-yellow-400 font-black text-lg drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]">{state.profile.xp.toLocaleString()}</span>
            </div>
            <Progress value={state.profile.xp % 5000} max={5000} variant="xp" className="shadow-inner" />
            <p className="text-indigo-400/80 text-[10px] uppercase font-black tracking-widest mt-2 text-right">{5000 - (state.profile.xp % 5000)} XP to Next Tier</p>
          </CardContent>
        </Card>

        {/* Aura Companion */}
        <Card className="mt-auto border-indigo-500/20 bg-gradient-to-r from-indigo-950/30 to-surface-base border-t border-indigo-500/30 shadow-[0_-10px_30px_rgba(79,70,229,0.1)]">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-400 rounded-full blur-[15px] opacity-40 aura-pulse" />
                <AuraAvatar size="sm" mode="idle" />
              </div>
              <div>
                <h3 className="text-white font-black text-sm">Aura</h3>
                <p className="text-cyan-400/70 text-[9px] font-black uppercase tracking-[0.2em] relative inline-block">
                  <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                  Tactical AI Guide
                </p>
              </div>
              <SparklesIcon className="w-5 h-5 text-cyan-400 ml-auto animate-pulse" />
            </div>
            <p className="text-indigo-200/80 text-xs font-medium italic leading-relaxed">
              &quot;Access grid coordinates verified. Awaiting your command to engage the local boss entity.&quot;
            </p>
          </CardContent>
        </Card>
      </div>

      {/* ─── LEVEL MODAL ─── */}
      <AnimatePresence>
        {state.showLevelModal && selectedLevel && (
          <LevelModal level={selectedLevel} onClose={handleCloseModal} onStart={handleStartBattle} />
        )}
      </AnimatePresence>
    </div>
  );
}
