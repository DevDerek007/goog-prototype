"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PlusIcon } from "@heroicons/react/24/solid";
import type { UploadState } from "@/lib/types";
import { SUPPORTED_FILE_TYPES } from "@/lib/constants";

interface UploadZoneProps {
  upload: UploadState;
  onStartUpload: () => void;
  className?: string;
}

export default function UploadZone({ upload, onStartUpload, className = "" }: UploadZoneProps) {
  const isUploading = upload.status !== "idle";

  return (
    <motion.div
      onClick={() => !isUploading && onStartUpload()}
      whileHover={!isUploading ? { scale: 1.01, backgroundColor: "rgb(30 41 59)", borderColor: "#3B82F6", boxShadow: "0 10px 25px -5px rgba(59,130,246,0.15)" } : {}}
      whileTap={!isUploading ? { scale: 0.99 } : {}}
      className={`w-full overflow-hidden border-4 border-dashed rounded-[2rem] h-64 flex flex-col items-center justify-center text-center transition-all group relative ${
        isUploading
          ? "bg-indigo-900/20 border-indigo-500"
          : "border-slate-700 bg-slate-800/50 cursor-pointer"
      } ${className}`}
    >
      {isUploading && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${upload.progress}%` }}
          className="absolute left-0 top-0 h-full bg-blue-500/10 pointer-events-none"
        />
      )}

      <AnimatePresence mode="wait">
        {!isUploading ? (
          <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="flex flex-col items-center p-8">
            <motion.div
              whileHover={{ rotate: 90 }}
              className="w-20 h-20 bg-slate-700 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors shadow-xl"
            >
              <PlusIcon className="w-10 h-10 text-white" />
            </motion.div>
            <h4 className="text-white font-black text-2xl mb-2 group-hover:text-blue-400 transition-colors">
              Drag & Drop Lore Fragments
            </h4>
            <p className="text-slate-400 text-base font-medium">
              Upload PDF curriculum to auto-generate offline Boss Battles.
            </p>
            <div className="flex gap-2 mt-6">
              {SUPPORTED_FILE_TYPES.map((type) => (
                <span key={type} className="bg-slate-900 border border-slate-700 text-slate-400 text-xs px-3 py-1 rounded-full font-bold">
                  {type}
                </span>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="uploading" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center p-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="w-20 h-20 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full mb-6"
            />
            <motion.h4
              key={upload.step}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-white font-black text-2xl mb-2 text-indigo-300 tracking-tight"
            >
              {upload.message}
            </motion.h4>
            <p className="text-indigo-400/60 text-lg font-bold animate-pulse">
              Running Local WebGPU Inference...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
