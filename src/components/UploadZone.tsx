"use client";

import { useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlusIcon, FireIcon } from "@heroicons/react/24/solid";
import type { UploadState } from "@/lib/types";
import { SUPPORTED_FILE_TYPES } from "@/lib/constants";

interface UploadZoneProps {
  upload: UploadState;
  onStartUpload: (file: File) => void;
  className?: string;
}

export default function UploadZone({ upload, onStartUpload, className = "" }: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isUploading = upload.status !== "idle";

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onStartUpload(file);
    }
  }, [onStartUpload]);

  const triggerFileInput = useCallback(() => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  }, [isUploading]);

  return (
    <motion.div
      onClick={triggerFileInput}
      whileHover={!isUploading ? { scale: 1.01, backgroundColor: "rgba(30,27,75,0.5)", borderColor: "#06b6d4", boxShadow: "0 0 30px rgba(6,182,212,0.2)" } : {}}
      whileTap={!isUploading ? { scale: 0.99 } : {}}
      className={`w-full overflow-hidden border-[3px] border-dashed rounded-[2rem] h-64 flex flex-col items-center justify-center text-center transition-all group relative ${
        isUploading
          ? "bg-indigo-950/60 border-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.3)] aura-pulse"
          : "border-indigo-500/30 bg-surface-raised cursor-pointer shadow-[inset_0_0_40px_rgba(79,70,229,0.05)]"
      } ${className}`}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept={SUPPORTED_FILE_TYPES.map(t => `.${t.toLowerCase()}`).join(',')}
      />

      {isUploading && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${upload.progress}%` }}
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-500/10 via-plasma-500/20 to-transparent pointer-events-none"
        />
      )}

      <AnimatePresence mode="wait">
        {!isUploading ? (
          <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="flex flex-col items-center p-8">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.5, type: "spring" }}
              className="w-20 h-20 bg-indigo-900/40 rounded-3xl flex items-center justify-center mb-6 border border-indigo-500/30 group-hover:bg-cyan-900/40 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-plasma-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <PlusIcon className="w-10 h-10 text-cyan-400 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)] relative z-10" />
            </motion.div>
            <h4 className="text-white font-black text-2xl mb-2 group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]">
              Initiate Matter Synthesis
            </h4>
            <p className="text-slate-400 text-sm font-medium max-w-sm mx-auto">
              Drop your syllabus here. Aura will transform the raw data into procedural boss encounters.
            </p>
            <div className="flex gap-2 mt-6">
              {SUPPORTED_FILE_TYPES.map((type) => (
                <span key={type} className="bg-slate-900/80 border border-indigo-500/30 text-indigo-400 text-[10px] px-3 py-1 rounded-full font-black uppercase tracking-wider shadow-inner">
                  {type}
                </span>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="uploading" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center p-8 relative z-10">
            {/* Scanning Beam Visual */}
            <motion.div 
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_20px_rgba(6,182,212,1)]"
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="w-20 h-20 border-[3px] border-indigo-500/30 border-t-cyan-400 rounded-full mb-6 flex items-center justify-center relative"
            >
                <div className="absolute inset-0 rounded-full border border-plasma-500/30 animate-ping" />
                <FireIcon className="w-8 h-8 text-cyan-400/80 animate-pulse drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
            </motion.div>
            <motion.h4
              key={upload.message}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-white font-black text-xl mb-2 text-cyan-300 tracking-tight drop-shadow-[0_0_8px_rgba(6,182,212,0.4)]"
            >
              {upload.message}
            </motion.h4>
            <p className="text-indigo-400/80 text-[10px] font-black uppercase tracking-[0.2em] animate-pulse">
              Local WebGPU Synthesis Forging...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
