"use client";

import { useState, useCallback } from "react";
import type { AIStatus } from "./types";

// ─── Mock Responses (Tutor Philosophy: Socratic & Conceptual) ───

const MOCK_HINTS: Record<string, string[]> = {
  default: [
    "Instead of the answer, look for the 'power source' in this concept.",
    "Aura's Wisdom: How does this connect to the previous fragment?",
    "Think about the purpose — what is this trying to achieve?"
  ],
  biology: [
    "Recall the 'Kithgard Cells' — how do they generate energy?",
    "If the nucleus is the library, what is the blueprint?",
    "The cell membrane is like the dungeon gates — what decides who enters?"
  ],
  photosynthesis: [
    "Sunlight is the spark, but what are the ingredients?",
    "Aura's Guide: Imagine the plant is a solar-powered factory.",
    "Where is the carbon coming from? Is it from the air or the soil?"
  ],
};

const MOCK_BOSS_LOGIC: Record<string, string> = {
  default: "The boss's statement contains a fundamental misunderstanding of the process. Seek the conceptual link.",
};

const MOCK_LORE_DESCRIPTIONS: Record<string, string> = {
  default: "A crystallized fragment of understanding, forged in the fires of critical thinking.",
};

const MOCK_PCG_LOGS: string[] = [
  "⚡ Initializing Local WebGPU Context...",
  "🔍 Analyzing Curriculum Structure...",
  "🧬 Identifying Conceptual Nodes...",
  "👺 Synthesizing Common Enemies...",
  "🐉 Forging Level Boss from Core Logic...",
  "🗺️ Painting World Biomes...",
  "✅ Realm Compiled - Ready for Exploration."
];

// ─── Aura Engine Class ───

export class AuraEngine {
  status: AIStatus = "idle";
  private statusCallback: ((status: AIStatus) => void) | null = null;

  constructor() {
    this.status = "idle";
  }

  onStatusChange(callback: (status: AIStatus) => void) {
    this.statusCallback = callback;
  }

  private setStatus(status: AIStatus) {
    this.status = status;
    this.statusCallback?.(status);
  }

  get isReady() { return this.status === "ready"; }
  get isLoading() { return this.status === "loading-model"; }

  async initialize(): Promise<void> {
    this.setStatus("loading-model");
    // Simulate model loading — in production, this would call WebLLM
    await new Promise(resolve => setTimeout(resolve, 2000));
    this.setStatus("ready");
  }

  async generateHint(topic: string): Promise<string> {
    this.setStatus("generating");
    await new Promise(resolve => setTimeout(resolve, 800));
    this.setStatus("ready");
    const hints = MOCK_HINTS[topic.toLowerCase()] || MOCK_HINTS.default;
    return hints[Math.floor(Math.random() * hints.length)];
  }

  async generateBossLogic(topic: string): Promise<string> {
    this.setStatus("generating");
    await new Promise(resolve => setTimeout(resolve, 600));
    this.setStatus("ready");
    return MOCK_BOSS_LOGIC[topic.toLowerCase()] || MOCK_BOSS_LOGIC.default;
  }

  async generateLoreDescription(fragmentName: string): Promise<string> {
    this.setStatus("generating");
    await new Promise(resolve => setTimeout(resolve, 500));
    this.setStatus("ready");
    return MOCK_LORE_DESCRIPTIONS[fragmentName.toLowerCase()] || MOCK_LORE_DESCRIPTIONS.default;
  }

  async processCurriculum(fileName: string, onProgress: (msg: string, p: number) => void): Promise<void> {
    this.setStatus("generating");
    const dynamicLogs = [
      `⚡ Initializing WebGPU for ${fileName}...`,
      `🔍 Extracting Logic from ${fileName}...`,
      "🧬 Identifying Conceptual Nodes...",
      "👺 Synthesizing Common Enemies...",
      `🐉 Forging Boss from ${fileName} Logic...`,
      "🗺️ Painting World Biomes...",
      `✅ Realm Compiled from ${fileName} Lore.`
    ];

    for (let i = 0; i < dynamicLogs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      onProgress(dynamicLogs[i], ((i + 1) / dynamicLogs.length) * 100);
    }
    this.setStatus("ready");
  }
}

// ─── React Hook ───

let auraInstance: AuraEngine | null = null;

function getAuraInstance(): AuraEngine {
  if (!auraInstance) {
    auraInstance = new AuraEngine();
  }
  return auraInstance;
}

export function useAura() {
  const [status, setStatus] = useState<AIStatus>("idle");
  const engine = getAuraInstance();

  // Register status callback
  engine.onStatusChange(setStatus);

  const initialize = useCallback(async () => {
    try {
      await engine.initialize();
    } catch {
      setStatus("offline-fallback");
    }
  }, [engine]);

  const generateHint = useCallback(async (topic: string) => {
    try {
      return await engine.generateHint(topic);
    } catch {
      setStatus("offline-fallback");
      return MOCK_HINTS.default[0];
    }
  }, [engine]);

  const generateBossLogic = useCallback(async (topic: string) => {
    try {
      return await engine.generateBossLogic(topic);
    } catch {
      setStatus("offline-fallback");
      return MOCK_BOSS_LOGIC.default;
    }
  }, [engine]);

  const generateLoreDescription = useCallback(async (fragmentName: string) => {
    try {
      return await engine.generateLoreDescription(fragmentName);
    } catch {
      setStatus("offline-fallback");
      return MOCK_LORE_DESCRIPTIONS.default;
    }
  }, [engine]);

  const processCurriculum = useCallback(async (fileName: string, onProgress: (msg: string, p: number) => void) => {
    try {
      return await engine.processCurriculum(fileName, onProgress);
    } catch {
      setStatus("offline-fallback");
    }
  }, [engine]);

  return {
    status,
    isReady: status === "ready",
    isLoading: status === "loading-model",
    isGenerating: status === "generating",
    initialize,
    generateHint,
    generateBossLogic,
    generateLoreDescription,
    processCurriculum,
  };
}
