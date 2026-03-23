"use client";

import { motion } from "framer-motion";
import { ShieldCheckIcon, BoltIcon, SparklesIcon } from "@heroicons/react/24/solid";
import type { Ability } from "@/lib/types";

const iconComponents = {
  ShieldCheckIcon,
  BoltIcon,
  SparklesIcon,
};

const activeColors: Record<string, { bg: string; border: string; shadow: string; text: string }> = {
  feynman:    { bg: "bg-indigo-900/40", border: "border-indigo-500", shadow: "shadow-[0_0_15px_rgba(99,102,241,0.3)]", text: "text-indigo-400" },
  spacedRep:  { bg: "bg-blue-900/40",   border: "border-blue-500",   shadow: "shadow-[0_0_15px_rgba(59,130,246,0.3)]",  text: "text-blue-400" },
  activeRecall: { bg: "bg-purple-900/40", border: "border-purple-500", shadow: "shadow-[0_0_15px_rgba(139,92,246,0.3)]", text: "text-purple-400" },
};

interface AbilitySlotProps {
  ability: Ability;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export default function AbilitySlot({ ability, isSelected, onSelect }: AbilitySlotProps) {
  const IconComponent = iconComponents[ability.iconName];
  const colors = activeColors[ability.id] || activeColors.feynman;

  return (
    <motion.div
      onClick={() => onSelect(ability.id)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-4 ${
        isSelected
          ? `${colors.bg} ${colors.border} ${colors.shadow}`
          : "bg-slate-900 border-slate-700 hover:border-slate-500"
      }`}
    >
      <IconComponent className={`w-10 h-10 ${isSelected ? colors.text : "text-slate-600"}`} />
      <div>
        <h4 className={`font-black text-sm ${isSelected ? "text-white" : "text-slate-300"}`}>
          {ability.name}
        </h4>
        <p className="text-xs text-slate-400">{ability.description}</p>
      </div>
    </motion.div>
  );
}
