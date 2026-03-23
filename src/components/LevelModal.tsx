"use client";

import { motion } from "framer-motion";
import { XMarkIcon, HeartIcon, StarIcon, BoltIcon } from "@heroicons/react/24/solid";
import type { LevelNode } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Props {
  level: LevelNode;
  onClose: () => void;
  onStart: (levelId: string) => void;
}

export default function LevelModal({ level, onClose, onStart }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg"
      >
        <Card className="border-2 border-slate-700/80 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.6)]">
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950/30 border-b border-slate-700/50 p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-indigo-900/40 border-2 border-indigo-500 rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                {level.icon}
              </div>
              <div>
                <h2 className="text-white font-black text-xl">{level.name}</h2>
                <p className="text-slate-400 text-sm font-medium">{level.description}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="text-slate-400">
              <XMarkIcon className="w-5 h-5" />
            </Button>
          </div>

          <CardContent className="p-6 flex flex-col gap-5">
            {/* Enemy Preview */}
            <Card className="border-red-500/20 bg-red-950/20">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="w-16 h-16 bg-red-900/30 border-2 border-red-500 rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                  {level.enemy.icon}
                </div>
                <div className="flex-1">
                  <p className="text-red-400 text-[10px] font-black uppercase tracking-widest">Enemy</p>
                  <p className="text-white font-bold text-lg">{level.enemy.name}</p>
                  <p className="text-slate-400 text-xs font-medium">{level.enemy.description}</p>
                </div>
                <Badge variant="destructive">
                  <HeartIcon className="w-3.5 h-3.5" />
                  {level.enemy.maxHP}
                </Badge>
              </CardContent>
            </Card>

            {/* Rewards */}
            <div className="flex items-center gap-3">
              <Card className="flex-1 border-yellow-500/20">
                <CardContent className="p-4 flex items-center gap-3">
                  <StarIcon className="w-6 h-6 text-yellow-500" />
                  <div>
                    <span className="text-white font-black">{level.rewards.xp} XP</span>
                    <p className="text-slate-500 text-[10px] font-bold uppercase">Reward</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="flex-1 border-indigo-500/20">
                <CardContent className="p-4 flex items-center gap-3">
                  <BoltIcon className="w-6 h-6 text-indigo-400" />
                  <div>
                    <span className="text-white font-black">{level.stages.length} Stages</span>
                    <p className="text-slate-500 text-[10px] font-bold uppercase">Challenges</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Lore Reward */}
            {level.rewards.loreFragment && (
              <Card className="border-indigo-500/20 bg-indigo-950/20">
                <CardContent className="p-4 flex items-center gap-3">
                  <span className="text-2xl">📜</span>
                  <div>
                    <Badge variant="default" className="mb-0.5">Lore Fragment</Badge>
                    <p className="text-white font-bold text-sm">{level.rewards.loreFragment.name}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Start Button */}
            <Button
              variant="game"
              size="lg"
              onClick={() => onStart(level.id)}
              className="w-full text-xl py-6"
            >
              ⚔️ BEGIN QUEST
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
