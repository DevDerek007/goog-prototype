"use client";

import Link from "next/link";
import { DocumentTextIcon, WifiIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import type { RaidPreview } from "@/lib/types";
import ProgressBar from "./ProgressBar";

interface RaidCardProps {
  raid: RaidPreview;
  className?: string;
}

export default function RaidCard({ raid, className = "" }: RaidCardProps) {
  const { quest, peers, cachePercent, isAvailable } = raid;

  const colorClasses: Record<string, string> = {
    purple: "from-purple-400 to-indigo-600 border-indigo-700",
    blue: "from-blue-400 to-blue-600 border-blue-700",
    green: "from-green-400 to-green-600 border-green-700",
    red: "from-red-400 to-red-600 border-red-700",
    indigo: "from-indigo-400 to-indigo-600 border-indigo-700",
  };

  const hoverGlow: Record<string, string> = {
    purple: "bg-purple-500",
    blue: "bg-blue-500",
    green: "bg-green-500",
    red: "bg-red-500",
    indigo: "bg-indigo-500",
  };

  const content = (
    <motion.div
      whileHover={isAvailable ? { scale: 1.02, translateY: -5 } : {}}
      className={`bg-slate-800${isAvailable ? "" : "/50"} border-2 border-slate-700${isAvailable ? "/80" : "/50"} rounded-[2rem] p-6 transition-all flex flex-col justify-between h-48 group overflow-hidden relative shadow-lg ${
        !isAvailable ? "opacity-60 pointer-events-none" : ""
      } ${className}`}
    >
      {isAvailable && (
        <div className={`absolute -bottom-10 -right-10 w-48 h-48 ${hoverGlow[quest.color] || hoverGlow.purple} rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity`} />
      )}

      <div className="flex items-start justify-between relative z-10 w-full">
        <div className="flex gap-4">
          <div className={`w-16 h-16 bg-gradient-to-br ${colorClasses[quest.color] || colorClasses.purple} rounded-2xl flex items-center justify-center border-b-[4px] shadow-xl shrink-0`}>
            <DocumentTextIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h4 className={`text-white font-black text-xl leading-tight ${isAvailable ? "group-hover:text-purple-300" : ""} transition-colors`}>
              {isAvailable ? `Level Boss: ${quest.subject}` : `${quest.subject}: ${quest.topic}`}
            </h4>
            <p className="text-slate-400 text-sm font-medium mt-1">
              {isAvailable ? `Purify: ${quest.topic}` : "Pending Sync from Peer..."}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto relative z-10 w-full pt-4 border-t border-slate-700/50">
        {peers.length > 0 && (
          <div className="flex -space-x-2">
            {peers.map((peer) => (
              <img key={peer.id} className="w-8 h-8 rounded-full border-2 border-slate-800 shadow-sm" src={peer.avatarUrl} alt={peer.name} />
            ))}
            {peers.length > 2 && (
              <span className="w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-xs font-bold text-white">
                +{peers.length - 2}
              </span>
            )}
          </div>
        )}

        <div className={`flex flex-col items-end gap-1.5 ${peers.length > 0 ? "w-1/2" : "w-full"}`}>
          <span className={`font-bold text-xs uppercase tracking-widest flex items-center gap-1 ${
            isAvailable ? "text-blue-400" : "text-slate-500"
          }`}>
            {!isAvailable && <WifiIcon className="w-3 h-3" />}
            {isAvailable ? `Cached: ${cachePercent}%` : `Syncing ${cachePercent}%`}
          </span>
          <ProgressBar
            value={cachePercent}
            color={isAvailable ? "blue" : "slate"}
            showValue={false}
            height="h-2"
          />
        </div>
      </div>
    </motion.div>
  );

  if (isAvailable) {
    return <Link href="/quest">{content}</Link>;
  }
  return content;
}
