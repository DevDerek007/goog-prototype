import type {
  Quest, Ability, LoreFragment, MeshPeer, RaidPreview, UserProfile,
  UploadState, AdventureStage, Biome, LevelNode, EnemyTemplate, HeroState,
} from "./types";

// ─── Game Config ───

export const COMBO_MAX = 3;
export const BOSS_HP_PER_COMBO = 33.3;
export const INITIAL_LIVES = 3;
export const UPLOAD_INTERVAL_MS = 1500;
export const SUPPORTED_FILE_TYPES = ["PDF", "TXT", "MD"] as const;
export const TOTAL_STAGES = 5;
export const HERO_BASE_ATTACK = 25;
export const ENEMY_ATTACK_BASE = 15;

export const UPLOAD_MESSAGES = [
  "Synthesizing Curriculum Data...",
  "Generating Common Enemies...",
  "Assembling Level Boss...",
  "Realm Ready! Transferring...",
] as const;

// ─── Mock Abilities ───

export const MOCK_ABILITIES: Ability[] = [
  { id: "feynman", name: "Feynman Shield", description: "Explain simply to block attacks.", iconName: "ShieldCheckIcon", type: "defense", cooldownMs: 30000 },
  { id: "spacedRep", name: "Spaced Strike", description: "Boost recall power continuously.", iconName: "BoltIcon", type: "offense", cooldownMs: 20000 },
  { id: "activeRecall", name: "Recall Surge", description: "Summon knowledge from deep memory.", iconName: "SparklesIcon", type: "support", cooldownMs: 25000 },
];

// ─── Mock Lore Fragments ───

export const MOCK_LORE_FRAGMENTS: LoreFragment[] = [
  { id: "lore-001", name: "Photosynthesis", color: "indigo", iconName: "SunIcon", xp: 500, questId: "quest-photosynthesis" },
  { id: "lore-002", name: "Immune System", color: "purple", iconName: "ShieldCheckIcon", xp: 750, questId: "quest-immune" },
  { id: "lore-003", name: "Cellular Resp.", color: "blue", iconName: "FireIcon", xp: 1000, questId: "quest-biology" },
];

// ─── Default Hero ───

export const DEFAULT_HERO: HeroState = {
  name: "Scholar",
  icon: "/Goog_Logo/Goog - logo.jpg",
  maxHP: 100,
  currentHP: 100,
  attack: HERO_BASE_ATTACK,
  defense: 5,
  level: 1,
};

// ─── Enemy Templates ───

export const ENEMIES: Record<string, EnemyTemplate> = {
  goblin:   { name: "Confusion Goblin",   icon: "👺", maxHP: 60,  attack: 10, description: "A weak minion of misinformation." },
  skeleton: { name: "Recall Skeleton",    icon: "💀", maxHP: 80,  attack: 15, description: "Forgotten knowledge rises again." },
  slime:    { name: "Data Slime",         icon: "🟢", maxHP: 50,  attack: 8,  description: "A blob of unprocessed data." },
  wolf:     { name: "Logic Wolf",         icon: "🐺", maxHP: 90,  attack: 18, description: "Hunts down logical fallacies." },
  golem:    { name: "Misconception Golem",icon: "🗿", maxHP: 120, attack: 20, description: "A towering wall of false beliefs." },
  mage:     { name: "Half-Truth Mage",    icon: "🧙", maxHP: 100, attack: 22, description: "Weaves spells of partial understanding." },
  dragon:   { name: "Ignorance Dragon",   icon: "🐉", maxHP: 150, attack: 25, description: "The apex boss of this realm." },
  wraith:   { name: "Doubt Wraith",       icon: "👻", maxHP: 70,  attack: 12, description: "Erodes confidence with whispers." },
};

// ─── Biology Biome: 8 Level Nodes ───

const BIOLOGY_LEVELS: LevelNode[] = [
  {
    id: "bio-01", name: "Cell Basics", description: "Learn the fundamental building blocks of life.",
    icon: "🔬", status: "unlocked", x: 15, y: 80, connectsTo: ["bio-02"],
    enemy: ENEMIES.slime,
    rewards: { xp: 200 },
    stages: [{
      id: "bio-01-s1", name: "Scout", icon: "⚡", subtitle: "Quick Recall", narration: "A Data Slime blocks your path! What do you know about cells?",
      xpReward: 100, hpDamageOnFail: 1,
      challenge: { type: "flashcard", question: "What is the basic unit of life?", correctAnswer: "Cell", wrongAnswer: "Atom", timerSeconds: 8 },
    }, {
      id: "bio-01-s2", name: "Guardian", icon: "🛡️", subtitle: "Prove Your Knowledge", narration: "Defeat the slime with understanding!",
      xpReward: 100, hpDamageOnFail: 1,
      challenge: { type: "mcq", question: "Which organelle contains the cell's genetic material?", options: ["Mitochondria", "Ribosome", "Nucleus", "Golgi body"], correctIndex: 2, explanation: "The nucleus houses DNA, the cell's genetic blueprint.", xpReward: 100 },
    }],
  },
  {
    id: "bio-02", name: "Cell Membrane", description: "Understand the cell's protective barrier.",
    icon: "🛡️", status: "locked", x: 30, y: 60, connectsTo: ["bio-03"],
    enemy: ENEMIES.goblin,
    rewards: { xp: 300 },
    stages: [{
      id: "bio-02-s1", name: "Recall", icon: "⚡", subtitle: "Speed Round", narration: "A Confusion Goblin attacks! It distorts your memory of membranes.",
      xpReward: 150, hpDamageOnFail: 1,
      challenge: { type: "flashcard", question: "The cell membrane is primarily made of:", correctAnswer: "Phospholipid bilayer", wrongAnswer: "Cellulose wall", timerSeconds: 10 },
    }, {
      id: "bio-02-s2", name: "Forge", icon: "🔥", subtitle: "Complete the Incantation", narration: "Fill in the missing knowledge to forge your shield!",
      xpReward: 150, hpDamageOnFail: 1,
      challenge: { type: "fillblank", sentence: "The cell membrane controls what enters and exits the cell through __BLANK__ permeability.", correctWord: "selective", hintLetters: 2, aiHint: "Think about how the membrane chooses what passes through..." },
    }],
  },
  {
    id: "bio-03", name: "Mitochondria", description: "The powerhouse of the cell awaits.",
    icon: "⚡", status: "locked", x: 50, y: 40, connectsTo: ["bio-04"],
    enemy: ENEMIES.skeleton,
    rewards: { xp: 400, loreFragment: { id: "lore-003", name: "Cellular Resp.", color: "blue", iconName: "FireIcon", xp: 1000, questId: "bio-03" } },
    stages: [{
      id: "bio-03-s1", name: "Scout", icon: "⚡", subtitle: "Quick Recall", narration: "A Recall Skeleton rises! It forgot everything about energy production.",
      xpReward: 150, hpDamageOnFail: 1,
      challenge: { type: "flashcard", question: "What organelle is the 'powerhouse of the cell'?", correctAnswer: "Mitochondria", wrongAnswer: "Chloroplast", timerSeconds: 8 },
    }, {
      id: "bio-03-s2", name: "Sequence", icon: "🧩", subtitle: "Order the Steps", narration: "Arrange the stages of cellular respiration correctly!",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "sequence", instruction: "Arrange the stages of cellular respiration:", correctOrder: ["Glycolysis", "Pyruvate Oxidation", "Krebs Cycle", "Electron Transport Chain"], shuffledOrder: ["Krebs Cycle", "Electron Transport Chain", "Glycolysis", "Pyruvate Oxidation"] },
    }, {
      id: "bio-03-s3", name: "Guardian", icon: "🛡️", subtitle: "Final Test", narration: "One last challenge before the skeleton falls!",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "mcq", question: "What is the final electron acceptor in the ETC?", options: ["CO₂", "H₂O", "O₂", "NADH"], correctIndex: 2, explanation: "Oxygen accepts electrons at the end of the electron transport chain, forming water.", xpReward: 200 },
    }],
  },
  {
    id: "bio-04", name: "Photosynthesis", description: "How plants convert light to energy.",
    icon: "☀️", status: "locked", x: 70, y: 25, connectsTo: ["bio-05"],
    enemy: ENEMIES.wolf,
    rewards: { xp: 450, loreFragment: { id: "lore-001", name: "Photosynthesis", color: "indigo", iconName: "SunIcon", xp: 500, questId: "bio-04" } },
    stages: [{
      id: "bio-04-s1", name: "Recall", icon: "⚡", subtitle: "Speed Round", narration: "The Logic Wolf prowls! It questions your knowledge of photosynthesis.",
      xpReward: 150, hpDamageOnFail: 1,
      challenge: { type: "flashcard", question: "Where does photosynthesis primarily occur?", correctAnswer: "Chloroplast", wrongAnswer: "Mitochondria", timerSeconds: 8 },
    }, {
      id: "bio-04-s2", name: "Fill", icon: "🔥", subtitle: "Complete the Incantation", narration: "Complete the photosynthesis equation!",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "fillblank", sentence: "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6__BLANK__", correctWord: "O₂", hintLetters: 1, aiHint: "What gas do plants release? We breathe it in..." },
    }],
  },
  {
    id: "bio-05", name: "DNA Structure", description: "The blueprint of all living things.",
    icon: "🧬", status: "locked", x: 55, y: 15, connectsTo: ["bio-06"],
    enemy: ENEMIES.wraith,
    rewards: { xp: 400 },
    stages: [{
      id: "bio-05-s1", name: "Sequence", icon: "🧩", subtitle: "Order the Steps", narration: "The Doubt Wraith scrambles your memory! Reorder the DNA structure hierarchy.",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "sequence", instruction: "Order from smallest to largest:", correctOrder: ["Nucleotide", "Gene", "Chromosome", "Genome"], shuffledOrder: ["Genome", "Nucleotide", "Chromosome", "Gene"] },
    }, {
      id: "bio-05-s2", name: "Guardian", icon: "🛡️", subtitle: "Prove Your Knowledge", narration: "Dispel the wraith with facts!",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "mcq", question: "Which base pairs with Adenine in DNA?", options: ["Cytosine", "Guanine", "Thymine", "Uracil"], correctIndex: 2, explanation: "In DNA, Adenine always pairs with Thymine (A-T). In RNA, it pairs with Uracil.", xpReward: 200 },
    }],
  },
  {
    id: "bio-06", name: "Immune Response", description: "Your body's defense army.",
    icon: "🛡️", status: "locked", x: 35, y: 20, connectsTo: ["bio-07"],
    enemy: ENEMIES.mage,
    rewards: { xp: 500, loreFragment: { id: "lore-002", name: "Immune System", color: "purple", iconName: "ShieldCheckIcon", xp: 750, questId: "bio-06" } },
    stages: [{
      id: "bio-06-s1", name: "Recall", icon: "⚡", subtitle: "Speed Round", narration: "The Half-Truth Mage casts illusions about your immune system!",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "flashcard", question: "Which cells are the 'soldiers' of the immune system?", correctAnswer: "White blood cells", wrongAnswer: "Red blood cells", timerSeconds: 10 },
    }, {
      id: "bio-06-s2", name: "Fill", icon: "🔥", subtitle: "Complete the Incantation", narration: "Complete the spell to break the mage's illusion!",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "fillblank", sentence: "Vaccines work by introducing a weakened form of a pathogen to trigger __BLANK__ production.", correctWord: "antibody", hintLetters: 2, aiHint: "These Y-shaped proteins are produced by B cells to fight specific pathogens..." },
    }],
  },
  {
    id: "bio-07", name: "Evolution", description: "Natural selection and adaptation.",
    icon: "🦎", status: "locked", x: 20, y: 35, connectsTo: ["bio-08"],
    enemy: ENEMIES.golem,
    rewards: { xp: 500 },
    stages: [{
      id: "bio-07-s1", name: "Guardian", icon: "🛡️", subtitle: "Challenge the Golem", narration: "The Misconception Golem stands firm! It believes evolution is 'just a theory.'",
      xpReward: 250, hpDamageOnFail: 1,
      challenge: { type: "mcq", question: "What is the driving mechanism of evolution?", options: ["Lamarckism", "Spontaneous generation", "Natural selection", "Intelligent design"], correctIndex: 2, explanation: "Natural selection, proposed by Darwin, is the primary mechanism: organisms better adapted to their environment survive and reproduce.", xpReward: 250 },
    }, {
      id: "bio-07-s2", name: "Sequence", icon: "🧩", subtitle: "Order the Timeline", narration: "Crack the golem by ordering evolutionary evidence!",
      xpReward: 250, hpDamageOnFail: 1,
      challenge: { type: "sequence", instruction: "Order from earliest to latest evidence of life:", correctOrder: ["Prokaryotes", "Eukaryotes", "Multicellular Life", "Mammals"], shuffledOrder: ["Mammals", "Prokaryotes", "Multicellular Life", "Eukaryotes"] },
    }],
  },
  {
    id: "bio-08", name: "Realm Boss: Life Itself", description: "Defeat the Ignorance Dragon to claim the Biology Realm.",
    icon: "🐉", status: "locked", x: 50, y: 70, connectsTo: [],
    enemy: ENEMIES.dragon,
    rewards: { xp: 1000, loreFragment: { id: "lore-boss", name: "Tree of Life", color: "green", iconName: "SparklesIcon", xp: 2000, questId: "bio-08" } },
    stages: [{
      id: "bio-08-s1", name: "Recall Gauntlet", icon: "⚡", subtitle: "Survive the Dragon's Breath", narration: "The Ignorance Dragon breathes fire! Quick — recall the basics!",
      xpReward: 200, hpDamageOnFail: 1,
      challenge: { type: "flashcard", question: "All living things are made of:", correctAnswer: "Cells", wrongAnswer: "Minerals", timerSeconds: 6 },
    }, {
      id: "bio-08-s2", name: "Knowledge Forge", icon: "🔥", subtitle: "Forge the Dragon Slayer", narration: "Forge the ultimate weapon of understanding!",
      xpReward: 300, hpDamageOnFail: 1,
      challenge: { type: "fillblank", sentence: "The theory of __BLANK__ by natural selection explains how species change over time.", correctWord: "evolution", hintLetters: 3, aiHint: "Darwin's most famous theory, often misunderstood as 'just a theory'..." },
    }, {
      id: "bio-08-s3", name: "Dragon Purification", icon: "👹", subtitle: "Disprove the Dragon!", narration: "The Dragon roars its final lie! Select the truth to purify it!",
      xpReward: 500, hpDamageOnFail: 0,
      challenge: {
        type: "boss-argument",
        bossStatement: "\"Cellular respiration only happens in animals. Plants use photosynthesis instead and don't need to break down glucose!\"",
        evidenceCards: [
          { id: "ev-1", text: "Plant cells contain mitochondria and perform cellular respiration.", isCorrect: true },
          { id: "ev-2", text: "Ribosomes are only found in animal cells.", isCorrect: false },
          { id: "ev-3", text: "Both plants and animals break down glucose into ATP via glycolysis.", isCorrect: true },
          { id: "ev-4", text: "Photosynthesis replaces the need for any energy production.", isCorrect: false },
          { id: "ev-5", text: "Plants perform respiration 24/7, photosynthesis only with light.", isCorrect: true },
        ],
        requiredCardIds: ["ev-1", "ev-3", "ev-5"],
        refutation: "Both plants AND animals perform cellular respiration! Plant cells have mitochondria and break down glucose via glycolysis and the Krebs cycle. Photosynthesis produces glucose, but respiration is still needed to convert it to ATP energy.",
      },
    }],
  },
];

// ─── Biomes ───

export const BIOMES: Biome[] = [
  {
    id: "biology",
    name: "Biology Realm",
    subtitle: "Kithgard Cells — The Dungeon of Life",
    icon: "🧬",
    color: "emerald",
    bgPattern: "black-scales",
    levels: BIOLOGY_LEVELS,
    isUnlocked: true,
  },
  {
    id: "physics",
    name: "Physics Realm",
    subtitle: "Backwoods Forces — The Forest of Motion",
    icon: "⚛️",
    color: "blue",
    bgPattern: "cubes",
    levels: [],
    isUnlocked: false,
  },
  {
    id: "chemistry",
    name: "Chemistry Realm",
    subtitle: "Sarven Elements — The Desert of Reactions",
    icon: "🧪",
    color: "amber",
    bgPattern: "black-mamba",
    levels: [],
    isUnlocked: false,
  },
];

// ─── Mock Quests (legacy, still used by some components) ───

export const MOCK_QUESTS: Quest[] = [
  {
    id: "quest-biology", subject: "Biology", topic: "Cellular Respiration", icon: "📗", color: "purple",
    questions: [
      { id: "q1", text: "What is the primary function of mitochondria?", options: ["It controls cell division", "ATP production (Energy)", "Protein translation"], correctIndex: 1, explanation: "Mitochondria are the powerhouses of the cell." },
    ],
    bossStatement: "\"Mitochondria is only for cell division.\"",
    bossRefutation: "Mitochondria generate ATP energy for the entire cellular structure.",
    loreReward: { id: "lore-003", name: "Cellular Resp.", color: "blue", iconName: "FireIcon", xp: 1000, questId: "quest-biology" },
  },
];

// ─── Mock Peers ───

export const MOCK_PEERS: MeshPeer[] = [
  { id: "peer-1", name: "Aya_PH", avatarUrl: "https://i.pravatar.cc/100?img=1", status: "connected", dataSeededMB: 256 },
  { id: "peer-2", name: "Minh_VN", avatarUrl: "https://i.pravatar.cc/100?img=2", status: "connected", dataSeededMB: 512 },
  { id: "peer-3", name: "Siti_MY", avatarUrl: "https://i.pravatar.cc/100?img=3", status: "syncing", dataSeededMB: 128 },
];

// ─── Mock Raids ───

export const MOCK_RAIDS: RaidPreview[] = [
  { quest: MOCK_QUESTS[0], peers: MOCK_PEERS.slice(0, 2), cachePercent: 100, isAvailable: true },
];

// ─── Default Profile ───

export const DEFAULT_PROFILE: UserProfile = {
  alias: "Derek L.",
  title: "ASEAN Creator",
  avatarUrl: "https://i.pravatar.cc/150?u=derek",
  xp: 4250,
  streak: 12,
  loreFragments: MOCK_LORE_FRAGMENTS,
  equippedAbility: "feynman",
};

// ─── Default Upload State ───

export const DEFAULT_UPLOAD: UploadState = {
  status: "idle",
  step: 0,
  message: UPLOAD_MESSAGES[0],
  progress: 0,
};
