"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { 
  SparklesIcon, 
  CloudArrowUpIcon, 
  BeakerIcon, 
  FireIcon, 
  ArrowRightIcon, 
  LockClosedIcon, 
  WifiIcon,
  CheckCircleIcon,
  GlobeAltIcon,
  CpuChipIcon
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGame } from "@/lib/store";
import { useAura } from "@/lib/ai-engine";
import UploadZone from "@/components/UploadZone";
import Sidebar from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LoreFactory() {
  const { state, dispatch } = useGame();
  const { processCurriculum } = useAura();
  const router = useRouter();

  const handleStartUpload = useCallback(async (file: File) => {
    dispatch({ type: "START_UPLOAD" });

    // Procedural Content Generation Simulation using the actual file name
    await processCurriculum(file.name, (msg, progress) => {
      // Pass the real-time AI logs to the UI state
      dispatch({ type: "ADVANCE_UPLOAD", message: msg, progress });
    });

    // Generate a clean name for the realm
    const displayName = file.name
      .split(".")[0]
      .replace(/[_-]/g, " ")
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    dispatch({ type: "SYNTHESIZE_REALM", displayName: `${displayName} Realm`, fileName: file.name });
    dispatch({ type: "COMPLETE_UPLOAD" });
  }, [dispatch, processCurriculum]);

  const synthesisComplete = state.upload.status === "complete";

  const handleEnterRealm = () => {
    // Navigate to dashboard where the new realm is now the current one
    router.push("/dashboard");
  };

  return (
    <div className="flex h-screen bg-surface-base overflow-hidden font-sans selection:bg-cyan-400 selection:text-slate-900">
      <Sidebar currentRoute="/lore" />

      <main className="flex-1 overflow-y-auto relative isolate pb-24 lg:pb-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-mamba.png')] opacity-20 pointer-events-none -z-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/20 via-surface-base to-surface-base -z-10" />

        {/* Header */}
        <div className="bg-surface-base/80 backdrop-blur-2xl border-b-[3px] border-indigo-900/50 px-8 py-8 flex flex-col md:flex-row md:items-end justify-between gap-4 sticky top-0 z-30 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-cyan-400 to-indigo-600 rounded-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-cyan-400/50">
              <BeakerIcon className="w-8 h-8 text-white drop-shadow-md" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-cyan-500/10 text-cyan-400 text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest border border-cyan-500/30">
                  PCG Innovation Hub
                </span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                Matter <span className="text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">Transformer</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-6 bg-slate-900/60 p-4 rounded-2xl border-2 border-indigo-500/20 shadow-inner">
            <div className="flex flex-col">
              <span className="text-indigo-400 text-[10px] font-black uppercase tracking-widest">Active Realms</span>
              <span className="text-white font-black text-2xl drop-shadow-[0_0_5px_rgba(255,255,255,0.4)]">3</span>
            </div>
            <div className="w-px h-8 bg-indigo-500/30" />
            <div className="flex flex-col">
              <span className="text-plasma-400 text-[10px] font-black uppercase tracking-widest">Bosses Forged</span>
              <span className="text-white font-black text-2xl drop-shadow-[0_0_5px_rgba(217,70,239,0.4)]">12</span>
            </div>
          </div>
        </div>

        <div className="p-8 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {/* Main Workspace */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="relative group">
              <p className="text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
                Transform raw curriculum data into procedural boss encounters. Bridge
                the readiness gap with AI-driven active recall.
              </p>
            </div>

            <div className="bg-surface-raised border-[3px] border-indigo-900/50 rounded-[2.5rem] p-10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] relative overflow-hidden backdrop-blur-sm px-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-xl flex items-center justify-center border border-cyan-500/30">
                  <CloudArrowUpIcon className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-white font-black text-xl">The Cauldron</h3>
                  <p className="text-slate-400 text-sm font-medium">Upload your syllabus as PDF/TXT. Aura will extract core concepts and synthesize level bosses.</p>
                </div>
              </div>

              {synthesisComplete ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full bg-slate-900/80 border-[3px] border-cyan-400/50 rounded-[2rem] p-12 flex flex-col items-center justify-center text-center gap-6 shadow-[0_0_50px_rgba(6,182,212,0.3)] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-10" />
                  <div className="w-24 h-24 bg-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(6,182,212,0.8)] relative z-10">
                    <CheckCircleIcon className="w-16 h-16 text-slate-950" />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-white font-black text-3xl mb-2 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">Realm Successfully Forged!</h4>
                    <p className="text-cyan-100/80 font-medium">The matter has been transformed into a new Adventure Realm.</p>
                  </div>
                  <div className="flex gap-4 mt-6 relative z-10">
                    <button 
                      onClick={() => dispatch({ type: "RESET_UPLOAD" })}
                      className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl border border-slate-600 transition-all font-black uppercase tracking-wider text-xs"
                    >
                      Process Another
                    </button>
                    <button 
                      onClick={handleEnterRealm}
                      className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all flex items-center gap-2 uppercase tracking-wide"
                    >
                      Enter {state.biomes.find(b => b.id === state.currentBiomeId)?.name || "New Realm"} <ArrowRightIcon className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <UploadZone upload={state.upload} onStartUpload={handleStartUpload} />
              )}

              {/* Recent Synthesis / Examples */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                <div className="bg-slate-900/60 border-l-4 border-indigo-900/50 hover:border-cyan-400 p-5 rounded-2xl flex items-center gap-4 group cursor-pointer shadow-inner transition-colors text-left relative overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-12 h-12 bg-cyan-950/50 border border-cyan-500/30 rounded-xl flex items-center justify-center text-2xl group-hover:scale-110 group-hover:bg-cyan-900/50 transition-all shadow-[0_0_10px_rgba(6,182,212,0.2)]">🧬</div>
                  <div>
                    <h4 className="text-white font-bold text-sm">Synthetic Biology</h4>
                    <p className="text-indigo-400/80 text-[10px] font-black uppercase mt-0.5 tracking-wider">Realm: Kithgard Cells</p>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-slate-600 ml-auto group-hover:text-cyan-400 transition-colors relative z-10" />
                </div>
                <div className="bg-slate-900/60 border-l-4 border-indigo-900/50 p-5 rounded-2xl flex items-center gap-4 opacity-50 text-left shadow-inner">
                  <div className="w-12 h-12 bg-indigo-950/50 border border-indigo-500/30 rounded-xl flex items-center justify-center text-2xl">⚛️</div>
                  <div>
                    <h4 className="text-slate-300 font-bold text-sm">Dynamic Forces</h4>
                    <p className="text-slate-500 text-[10px] font-black uppercase mt-0.5 tracking-wider">Realm: Locked</p>
                  </div>
                  <LockClosedIcon className="w-4 h-4 text-slate-600 ml-auto" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Pillar Info */}
          <div className="flex flex-col gap-6 text-left">
            <Card className="bg-gradient-to-br from-indigo-950/60 to-surface-raised border-indigo-500/20 text-left relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-indigo-500/50" />
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] text-cyan-400 uppercase font-black tracking-[0.2em] flex items-center gap-2">
                  <SparklesIcon className="w-4 h-4" /> Pillar I: Local-First AI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Inference runs entirely on your device via <span className="text-cyan-300 font-bold">WebLLM + WebGPU</span>. We serve the &quot;Offline Majority&quot; of rural ASEAN.
                </p>
                <div className="flex items-center gap-2 text-cyan-300 font-black text-[10px] bg-cyan-500/10 p-2.5 rounded-lg border border-cyan-500/20 justify-center uppercase tracking-widest shadow-inner relative overflow-hidden group">
                   <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-transparent via-cyan-400 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                   DATA PRIVACY BY DESIGN
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-950/60 to-surface-raised border-blue-500/20 text-left relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-500/50" />
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] text-blue-400 uppercase font-black tracking-[0.2em] flex items-center gap-2">
                  <WifiIcon className="w-4 h-4" /> Pillar II: Mesh Sync
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  Share synthesized lore fragments with teammates via <span className="text-blue-300 font-bold">P2P Mesh Networking</span>. No server connection required.
                </p>
                <div className="flex items-center gap-2 text-blue-300 font-black text-[10px] bg-blue-500/10 p-2.5 rounded-lg border border-blue-500/20 justify-center uppercase tracking-widest shadow-inner">
                   OFFLINE-READY MULTIPLAYER
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-indigo-950/60 to-surface-raised border-plasma-500/20 text-left relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-plasma-500/50" />
              <CardHeader className="pb-2">
                <CardTitle className="text-[10px] text-plasma-400 uppercase font-black tracking-[0.2em] flex items-center gap-2">
                  <FireIcon className="w-4 h-4" /> Pillar III: Agentic Tutor
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Aura acts as a <span className="text-plasma-300 font-bold">Creative Partner</span>, providing Socratic hints instead of direct answers. We empower creators, not cheaters.
                </p>
              </CardContent>
            </Card>

            <div className="mt-8 p-6 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-[2rem] shadow-[0_15px_40px_rgba(6,182,212,0.4)] relative overflow-hidden group border border-cyan-300/50">
               <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full duration-1000 transition-transform" />
               <FireIcon className="w-20 h-20 text-white/10 absolute -bottom-4 -right-4 rotate-12 group-hover:scale-110 transition-transform" />
               <h3 className="text-white font-black text-xl mb-1 drop-shadow-md">Creator Festival</h3>
               <p className="text-cyan-100 text-sm font-medium mb-5">Share your boss designs globally.</p>
               <Button className="w-full bg-slate-950 text-cyan-400 font-black rounded-xl hover:bg-slate-900 transition-colors border border-cyan-500/30 uppercase tracking-widest text-xs">
                  JOIN FESTIVAL
               </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
