"use client";

import { motion } from "framer-motion";
import { HeartIcon, StarIcon, ShieldCheckIcon, SparklesIcon } from "@heroicons/react/24/solid";
import type { HeroState, UserProfile } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Props {
  hero: HeroState;
  profile: UserProfile;
  className?: string;
}

export default function HeroCard({ hero, profile, className = "" }: Props) {
  return (
    <Card className={`border-indigo-500/20 bg-gradient-to-br from-slate-800/80 to-indigo-950/30 ${className}`}>
      <CardContent className="p-5">
        {/* Hero Visual */}
        <div className="flex items-center gap-4 mb-5">
          <motion.div
            whileHover={{ rotate: [0, -5, 5, 0] }}
            className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center text-3xl border-b-4 border-indigo-800 shadow-[0_0_25px_rgba(99,102,241,0.3)]"
          >
            {hero.icon}
          </motion.div>
          <div>
            <h3 className="text-white font-black text-lg">{profile.alias}</h3>
            <Badge variant="default">Lvl {hero.level} {hero.name}</Badge>
          </div>
        </div>

        {/* HP Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs font-bold mb-1.5">
            <span className="text-red-400 flex items-center gap-1"><HeartIcon className="w-3 h-3" /> HP</span>
            <span className="text-slate-400">{hero.currentHP}/{hero.maxHP}</span>
          </div>
          <Progress value={hero.currentHP} max={hero.maxHP} variant="health" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-2">
          <Card className="p-3 text-center border-yellow-500/20">
            <StarIcon className="w-4 h-4 text-yellow-500 mx-auto mb-0.5" />
            <span className="text-white font-black text-sm">{profile.xp.toLocaleString()}</span>
            <p className="text-slate-500 text-[9px] font-black uppercase tracking-wider">XP</p>
          </Card>
          <Card className="p-3 text-center border-blue-500/20">
            <ShieldCheckIcon className="w-4 h-4 text-blue-400 mx-auto mb-0.5" />
            <span className="text-white font-black text-sm">{hero.attack}</span>
            <p className="text-slate-500 text-[9px] font-black uppercase tracking-wider">ATK</p>
          </Card>
          <Card className="p-3 text-center border-purple-500/20">
            <SparklesIcon className="w-4 h-4 text-indigo-400 mx-auto mb-0.5" />
            <span className="text-white font-black text-sm">{profile.loreFragments.length}</span>
            <p className="text-slate-500 text-[9px] font-black uppercase tracking-wider">Lore</p>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}
