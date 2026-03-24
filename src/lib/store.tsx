"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { GameState, GameAction, BattleState, Biome } from "./types";
import {
  MOCK_QUESTS, MOCK_ABILITIES, MOCK_RAIDS, MOCK_PEERS,
  DEFAULT_PROFILE, DEFAULT_UPLOAD, UPLOAD_MESSAGES, COMBO_MAX,
  TOTAL_STAGES, BIOMES, DEFAULT_HERO, HERO_BASE_ATTACK, ENEMY_ATTACK_BASE, ENEMIES,
} from "./constants";

// ─── Initial State ───

const initialState: GameState = {
  profile: DEFAULT_PROFILE,
  quests: MOCK_QUESTS,
  abilities: MOCK_ABILITIES,
  raids: MOCK_RAIDS,
  meshPeers: MOCK_PEERS,
  aiStatus: "idle",
  activeQuest: null,
  combo: 0,
  lives: 3,
  abilityUsed: false,
  hintVisible: false,
  showReward: false,
  upload: DEFAULT_UPLOAD,
  // Adventure
  currentStage: 0,
  stageResults: [],
  xpEarned: 0,
  screenShake: false,
  showXpPopup: null,
  showDamageFlash: false,
  showStageTransition: false,
  auraMessage: "",
  challengeAnswered: false,
  lastAnswerCorrect: null,
  // Dungeon
  biomes: BIOMES,
  currentBiomeId: "biology",
  selectedLevelId: null,
  showLevelModal: false,
  hero: DEFAULT_HERO,
  battle: null,
};

// ─── Helpers ───

let xpPopupKey = 0;

function createBattle(level: typeof BIOMES[0]["levels"][0]): BattleState {
  return {
    heroHP: DEFAULT_HERO.maxHP,
    heroMaxHP: DEFAULT_HERO.maxHP,
    enemyHP: level.enemy.maxHP,
    enemyMaxHP: level.enemy.maxHP,
    enemyName: level.enemy.name,
    enemyIcon: level.enemy.icon,
    isHeroTurn: true,
    heroAttacking: false,
    enemyAttacking: false,
    battleLog: [`${level.enemy.name} appears!`],
    turnCount: 0,
  };
}

// ─── Reducer ───

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "SET_AI_STATUS":
      return { ...state, aiStatus: action.status };

    // ─── Upload ───
    case "START_UPLOAD":
      return { ...state, upload: { status: "uploading", step: 0, message: UPLOAD_MESSAGES[0], progress: 10 } };
    case "ADVANCE_UPLOAD": {
      const nextStep = Math.min(state.upload.step + 1, UPLOAD_MESSAGES.length - 1);
      return { 
        ...state, 
        upload: { 
          status: "uploading", 
          step: nextStep, 
          message: action.message || UPLOAD_MESSAGES[nextStep], 
          progress: action.progress || ((nextStep + 1) / UPLOAD_MESSAGES.length) * 100 
        } 
      };
    }
    case "SYNTHESIZE_REALM": {
      const newBiomeId = `synthesized-${Date.now()}`;
      const newBiome: Biome = {
        id: newBiomeId,
        name: action.displayName,
        subtitle: `Generated from ${action.fileName}`,
        icon: "✨",
        color: "indigo",
        bgPattern: "cubes",
        isUnlocked: true,
        levels: [
          {
            id: `${newBiomeId}-lvl1`,
            name: "Initial Extraction",
            description: "Begin your adventure into the logic of your lore.",
            icon: "🧬",
            status: "unlocked",
            x: 20 + Math.random() * 60,
            y: 20 + Math.random() * 60,
            connectsTo: [],
            enemy: ENEMIES.dragon, // Boss of the synthesis
            rewards: { xp: 1000 },
            stages: BIOMES[0].levels[0].stages, // Reuse biology stages for now as mock
          }
        ],
      };
      return { 
        ...state, 
        biomes: [...state.biomes, newBiome],
        currentBiomeId: newBiomeId,
      };
    }
    case "COMPLETE_UPLOAD": {
      const updatedBiomes = state.biomes.map(b => 
        b.id === "physics" ? { ...b, isUnlocked: true } : b
      );
      return { 
        ...state, 
        biomes: updatedBiomes,
        upload: { 
          status: "complete", 
          step: UPLOAD_MESSAGES.length - 1, 
          message: action.message || "✅ Realm Synthesis Complete!", 
          progress: 100 
        } 
      };
    }
    case "RESET_UPLOAD":
      return { ...state, upload: DEFAULT_UPLOAD };

    // ─── Legacy quest ───
    case "SET_ACTIVE_QUEST":
      return { ...state, activeQuest: action.quest, combo: 0, lives: 3, abilityUsed: false, hintVisible: false, showReward: false };
    case "ANSWER_QUESTION":
      return { ...state, combo: Math.min(state.combo + 1, COMBO_MAX) };
    case "USE_ABILITY":
      return { ...state, abilityUsed: true, hintVisible: true };
    case "PURIFY_BOSS":
      return state.combo >= COMBO_MAX ? { ...state, showReward: true } : state;
    case "DISMISS_REWARD":
      return { ...state, showReward: false };
    case "EQUIP_ABILITY":
      return { ...state, profile: { ...state.profile, equippedAbility: action.abilityId } };
    case "ADD_LORE_FRAGMENT":
      return { ...state, profile: { ...state.profile, loreFragments: [...state.profile.loreFragments, action.fragment], xp: state.profile.xp + action.fragment.xp } };

    case "RESET_QUEST":
      return {
        ...state, activeQuest: null, combo: 0, lives: 3, abilityUsed: false, hintVisible: false, showReward: false,
        currentStage: 0, stageResults: [], xpEarned: 0, screenShake: false, showXpPopup: null,
        showDamageFlash: false, showStageTransition: false, auraMessage: "", challengeAnswered: false, lastAnswerCorrect: null,
        battle: null,
      };

    // ─── Adventure ───
    case "START_ADVENTURE":
      return { ...state, currentStage: 0, stageResults: [], xpEarned: 0, lives: 3, abilityUsed: false, hintVisible: false, showStageTransition: true, challengeAnswered: false, lastAnswerCorrect: null, auraMessage: "" };
    case "SHOW_STAGE_TRANSITION":
      return { ...state, showStageTransition: true };
    case "HIDE_STAGE_TRANSITION":
      return { ...state, showStageTransition: false, challengeAnswered: false, lastAnswerCorrect: null };

    case "ANSWER_CHALLENGE_CORRECT": {
      xpPopupKey++;
      return {
        ...state, challengeAnswered: true, lastAnswerCorrect: true,
        xpEarned: state.xpEarned + action.xp,
        showXpPopup: { amount: action.xp, key: xpPopupKey },
        stageResults: [...state.stageResults, { stageId: `stage-${state.currentStage}`, passed: true, xpEarned: action.xp, timeTakenMs: 0 }],
        // Hero attacks enemy
        battle: state.battle ? {
          ...state.battle,
          enemyHP: Math.max(0, state.battle.enemyHP - HERO_BASE_ATTACK),
          heroAttacking: true,
          battleLog: [...state.battle.battleLog, `Scholar strikes for ${HERO_BASE_ATTACK} damage!`],
          turnCount: state.battle.turnCount + 1,
        } : null,
      };
    }

    case "ANSWER_CHALLENGE_WRONG": {
      const enemyDmg = ENEMY_ATTACK_BASE + Math.floor(Math.random() * 5);
      return {
        ...state, challengeAnswered: true, lastAnswerCorrect: false,
        lives: Math.max(0, state.lives - action.hpLoss),
        screenShake: true, showDamageFlash: true,
        stageResults: [...state.stageResults, { stageId: `stage-${state.currentStage}`, passed: false, xpEarned: 0, timeTakenMs: 0 }],
        // Enemy attacks hero
        battle: state.battle ? {
          ...state.battle,
          heroHP: Math.max(0, state.battle.heroHP - enemyDmg),
          enemyAttacking: true,
          battleLog: [...state.battle.battleLog, `${state.battle.enemyName} strikes for ${enemyDmg} damage!`],
          turnCount: state.battle.turnCount + 1,
        } : null,
      };
    }

    case "NEXT_STAGE": {
      const nextStage = state.currentStage + 1;
      const currentBiome = state.biomes.find(b => b.id === state.currentBiomeId);
      const currentLevel = currentBiome?.levels.find(l => l.id === state.selectedLevelId);
      const totalStagesForLevel = currentLevel?.stages.length || TOTAL_STAGES;

      if (nextStage >= totalStagesForLevel) {
        return { ...state, showReward: true, currentStage: nextStage };
      }
      return { ...state, currentStage: nextStage, showStageTransition: true, challengeAnswered: false, lastAnswerCorrect: null, abilityUsed: false, hintVisible: false };
    }

    case "CLEAR_FEEDBACK":
      return { ...state, screenShake: false, showDamageFlash: false, showXpPopup: null, battle: state.battle ? { ...state.battle, heroAttacking: false, enemyAttacking: false } : null };
    case "SET_AURA_MESSAGE":
      return { ...state, auraMessage: action.message, hintVisible: true };
    case "ADVENTURE_COMPLETE":
      return { ...state, showReward: true };

    // ─── Dungeon / Campaign ───
    case "SELECT_LEVEL":
      return { ...state, selectedLevelId: action.levelId, showLevelModal: true };
    case "CLOSE_LEVEL_MODAL":
      return { ...state, showLevelModal: false, selectedLevelId: null };

    case "START_BATTLE": {
      const biome = state.biomes.find(b => b.id === state.currentBiomeId);
      const level = biome?.levels.find(l => l.id === action.levelId);
      if (!level) return state;
      // Set level active
      const updatedBiomes = state.biomes.map(b => b.id !== state.currentBiomeId ? b : {
        ...b,
        levels: b.levels.map(l => l.id === action.levelId ? { ...l, status: "active" as const } : l),
      });
      return {
        ...state,
        biomes: updatedBiomes,
        selectedLevelId: action.levelId,
        showLevelModal: false,
        battle: createBattle(level),
        currentStage: 0,
        stageResults: [],
        xpEarned: 0,
        lives: 3,
        abilityUsed: false,
        hintVisible: false,
        showReward: false,
        showStageTransition: true,
        challengeAnswered: false,
        lastAnswerCorrect: null,
        auraMessage: "",
      };
    }

    case "HERO_ATTACK":
      if (!state.battle) return state;
      return { ...state, battle: { ...state.battle, heroAttacking: true, enemyHP: Math.max(0, state.battle.enemyHP - HERO_BASE_ATTACK) } };

    case "ENEMY_ATTACK": {
      if (!state.battle) return state;
      const dmg = ENEMY_ATTACK_BASE + Math.floor(Math.random() * 5);
      return { ...state, battle: { ...state.battle, enemyAttacking: true, heroHP: Math.max(0, state.battle.heroHP - dmg) } };
    }

    case "CLEAR_ATTACK_ANIMS":
      if (!state.battle) return state;
      return { ...state, battle: { ...state.battle, heroAttacking: false, enemyAttacking: false } };

    case "COMPLETE_LEVEL": {
      const updatedBiomes2 = state.biomes.map(b => {
        if (b.id !== state.currentBiomeId) return b;
        const completedLevel = b.levels.find(l => l.id === action.levelId);
        return {
          ...b,
          levels: b.levels.map(l => {
            if (l.id === action.levelId) return { ...l, status: "completed" as const };
            // Unlock connected levels
            if (completedLevel?.connectsTo.includes(l.id) && l.status === "locked") {
              return { ...l, status: "unlocked" as const };
            }
            return l;
          }),
        };
      });
      // Award XP + lore
      const biome3 = state.biomes.find(b => b.id === state.currentBiomeId);
      const completedLvl = biome3?.levels.find(l => l.id === action.levelId);
      const newXp = state.profile.xp + state.xpEarned;
      const newFragments = completedLvl?.rewards.loreFragment
        ? [...state.profile.loreFragments, completedLvl.rewards.loreFragment]
        : state.profile.loreFragments;
      return {
        ...state,
        biomes: updatedBiomes2,
        profile: { ...state.profile, xp: newXp, loreFragments: newFragments },
      };
    }

    case "SET_BIOME":
      return { ...state, currentBiomeId: action.biomeId };

    default:
      return state;
  }
}

// ─── Context ───

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
} | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error("useGame must be used within a GameProvider");
  return context;
}
