// ─── Goog: Core Type Definitions ───

export type AuraMode = "idle" | "bounce" | "celebrate" | "think";
export type AuraSize = "sm" | "md" | "lg" | "xl";
export type AIStatus = "idle" | "loading-model" | "ready" | "generating" | "offline-fallback";
export type UploadStatus = "idle" | "uploading" | "complete";
export type QuestPhase = "recall" | "boss";
export type AbilityType = "defense" | "offense" | "support";
export type PeerStatus = "connected" | "syncing" | "offline";

// ─── Dungeon / Campaign Types ───

export type LevelStatus = "locked" | "unlocked" | "active" | "completed";

export interface LevelNode {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: LevelStatus;
  x: number;                     // % position on map (0-100)
  y: number;                     // % position on map (0-100)
  connectsTo: string[];          // ids of next nodes
  stages: AdventureStage[];
  enemy: EnemyTemplate;
  rewards: { xp: number; loreFragment?: LoreFragment };
}

export interface EnemyTemplate {
  name: string;
  icon: string;
  maxHP: number;
  attack: number;
  description: string;
}

export interface Biome {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  color: string;
  bgPattern: string;
  levels: LevelNode[];
  isUnlocked: boolean;
}

export interface HeroState {
  name: string;
  icon: string;
  maxHP: number;
  currentHP: number;
  attack: number;
  defense: number;
  level: number;
}

export interface BattleState {
  heroHP: number;
  heroMaxHP: number;
  enemyHP: number;
  enemyMaxHP: number;
  enemyName: string;
  enemyIcon: string;
  isHeroTurn: boolean;
  heroAttacking: boolean;
  enemyAttacking: boolean;
  battleLog: string[];
  turnCount: number;
}

// ─── Adventure Challenge Types ───

export type ChallengeType = "flashcard" | "sequence" | "fillblank" | "mcq" | "boss-argument";

export interface FlashcardChallenge {
  type: "flashcard";
  question: string;
  correctAnswer: string;
  wrongAnswer: string;
  timerSeconds: number;
}

export interface SequenceChallenge {
  type: "sequence";
  instruction: string;
  correctOrder: string[];
  shuffledOrder: string[];
}

export interface FillBlankChallenge {
  type: "fillblank";
  sentence: string;
  correctWord: string;
  hintLetters: number;
  aiHint: string;
}

export interface McqChallenge {
  type: "mcq";
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
}

export interface BossArgumentChallenge {
  type: "boss-argument";
  bossStatement: string;
  evidenceCards: EvidenceCard[];
  requiredCardIds: string[];
  refutation: string;
}

export interface EvidenceCard {
  id: string;
  text: string;
  isCorrect: boolean;
}

export type Challenge =
  | FlashcardChallenge
  | SequenceChallenge
  | FillBlankChallenge
  | McqChallenge
  | BossArgumentChallenge;

// ─── Adventure Stage ───

export interface AdventureStage {
  id: string;
  name: string;
  icon: string;
  subtitle: string;
  narration: string;
  challenge: Challenge;
  xpReward: number;
  hpDamageOnFail: number;
}

export interface StageResult {
  stageId: string;
  passed: boolean;
  xpEarned: number;
  timeTakenMs: number;
}

// ─── Game Entities ───

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quest {
  id: string;
  subject: string;
  topic: string;
  icon: string;
  color: "purple" | "blue" | "green" | "red" | "indigo";
  questions: Question[];
  bossStatement: string;
  bossRefutation: string;
  loreReward: LoreFragment;
  stages?: AdventureStage[];
}

export interface Ability {
  id: string;
  name: string;
  description: string;
  iconName: "ShieldCheckIcon" | "BoltIcon" | "SparklesIcon";
  type: AbilityType;
  cooldownMs: number;
}

export interface LoreFragment {
  id: string;
  name: string;
  color: "indigo" | "purple" | "blue" | "green" | "yellow";
  iconName: "SunIcon" | "ShieldCheckIcon" | "FireIcon" | "SparklesIcon" | "BoltIcon";
  xp: number;
  questId: string;
}

export interface UserProfile {
  alias: string;
  title: string;
  avatarUrl: string;
  xp: number;
  streak: number;
  loreFragments: LoreFragment[];
  equippedAbility: string;
}

export interface MeshPeer {
  id: string;
  name: string;
  avatarUrl: string;
  status: PeerStatus;
  dataSeededMB: number;
}

export interface RaidPreview {
  quest: Quest;
  peers: MeshPeer[];
  cachePercent: number;
  isAvailable: boolean;
}

export interface UploadState {
  status: UploadStatus;
  step: number;
  message: string;
  progress: number;
}

// ─── Store State ───

export interface GameState {
  profile: UserProfile;
  quests: Quest[];
  abilities: Ability[];
  raids: RaidPreview[];
  meshPeers: MeshPeer[];
  aiStatus: AIStatus;
  // Active quest state
  activeQuest: Quest | null;
  combo: number;
  lives: number;
  abilityUsed: boolean;
  hintVisible: boolean;
  showReward: boolean;
  // Upload state
  upload: UploadState;
  // Adventure state
  currentStage: number;
  stageResults: StageResult[];
  xpEarned: number;
  screenShake: boolean;
  showXpPopup: { amount: number; key: number } | null;
  showDamageFlash: boolean;
  showStageTransition: boolean;
  auraMessage: string;
  challengeAnswered: boolean;
  lastAnswerCorrect: boolean | null;
  // Dungeon/Campaign state
  biomes: Biome[];
  currentBiomeId: string;
  selectedLevelId: string | null;
  showLevelModal: boolean;
  hero: HeroState;
  battle: BattleState | null;
}

export type GameAction =
  | { type: "SET_AI_STATUS"; status: AIStatus }
  | { type: "START_UPLOAD" }
  | { type: "ADVANCE_UPLOAD"; message?: string; progress?: number }
  | { type: "SYNTHESIZE_REALM"; displayName: string; fileName: string }
  | { type: "COMPLETE_UPLOAD"; message?: string }
  | { type: "RESET_UPLOAD" }
  | { type: "SET_ACTIVE_QUEST"; quest: Quest }
  | { type: "ANSWER_QUESTION" }
  | { type: "USE_ABILITY" }
  | { type: "PURIFY_BOSS" }
  | { type: "DISMISS_REWARD" }
  | { type: "RESET_QUEST" }
  | { type: "EQUIP_ABILITY"; abilityId: string }
  | { type: "ADD_LORE_FRAGMENT"; fragment: LoreFragment }
  // Adventure actions
  | { type: "START_ADVENTURE" }
  | { type: "SHOW_STAGE_TRANSITION" }
  | { type: "HIDE_STAGE_TRANSITION" }
  | { type: "ANSWER_CHALLENGE_CORRECT"; xp: number }
  | { type: "ANSWER_CHALLENGE_WRONG"; hpLoss: number }
  | { type: "NEXT_STAGE" }
  | { type: "CLEAR_FEEDBACK" }
  | { type: "SET_AURA_MESSAGE"; message: string }
  | { type: "ADVENTURE_COMPLETE" }
  // Dungeon/Campaign actions
  | { type: "SELECT_LEVEL"; levelId: string }
  | { type: "CLOSE_LEVEL_MODAL" }
  | { type: "START_BATTLE"; levelId: string }
  | { type: "HERO_ATTACK" }
  | { type: "ENEMY_ATTACK" }
  | { type: "CLEAR_ATTACK_ANIMS" }
  | { type: "COMPLETE_LEVEL"; levelId: string }
  | { type: "SET_BIOME"; biomeId: string };
