"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, lazy, Suspense } from "react";
import {
  HeartIcon, StarIcon, ChevronLeftIcon,
  SparklesIcon, ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import { motion, AnimatePresence } from "framer-motion";
import { useGame } from "@/lib/store";
import { TOTAL_STAGES } from "@/lib/constants";

// Challenge components
import FlashcardChallenge from "@/components/challenges/FlashcardChallenge";
import SequenceChallenge from "@/components/challenges/SequenceChallenge";
import FillBlankChallenge from "@/components/challenges/FillBlankChallenge";
import McqChallenge from "@/components/challenges/McqChallenge";
import BossArgumentChallenge from "@/components/challenges/BossArgumentChallenge";

// Visual feedback
import StageTransition from "@/components/StageTransition";
import XpPopup from "@/components/XpPopup";
import DamageFlash from "@/components/DamageFlash";
import AuraAvatar from "@/components/AuraAvatar";

// shadcn
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

// 3D Battle Scene — lazy loaded for performance
const BattleScene3D = lazy(() => import("@/components/BattleScene3D"));

function BattleLoading() {
  return (
    <div className="w-full h-[320px] lg:h-[380px] rounded-[2rem] bg-slate-800/60 border-2 border-slate-700/50 flex items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-3"
        />
        <p className="text-slate-500 font-bold text-sm">Loading Battle Arena...</p>
      </div>
    </div>
  );
}

export default function Quest() {
  const router = useRouter();
  const { state, dispatch } = useGame();
  const {
    currentStage, lives, xpEarned, showReward, showStageTransition,
    showXpPopup, showDamageFlash, challengeAnswered, lastAnswerCorrect,
    abilityUsed, hintVisible, auraMessage, battle, selectedLevelId,
  } = state;

  const currentBiome = state.biomes.find((b) => b.id === state.currentBiomeId);
  const currentLevel = currentBiome?.levels.find((l) => l.id === selectedLevelId);
  const stages = currentLevel?.stages || [];
  const stage = stages[currentStage];
  const totalStagesForLevel = stages.length || TOTAL_STAGES;
  const equippedAbility = state.abilities.find((a) => a.id === state.profile.equippedAbility);

  useEffect(() => {
    if (!showStageTransition && currentStage === 0 && !challengeAnswered) {
      dispatch({ type: "SHOW_STAGE_TRANSITION" });
    }
  }, []);// eslint-disable-line react-hooks/exhaustive-deps

  const handleCorrect = () => {
    if (!stage) return;
    dispatch({ type: "ANSWER_CHALLENGE_CORRECT", xp: stage.xpReward });
  };

  const handleWrong = () => {
    if (!stage) return;
    dispatch({ type: "ANSWER_CHALLENGE_WRONG", hpLoss: stage.hpDamageOnFail });
  };

  const handleNextStage = () => dispatch({ type: "NEXT_STAGE" });
  const handleDismissTransition = () => dispatch({ type: "HIDE_STAGE_TRANSITION" });
  const handleClearFeedback = () => dispatch({ type: "CLEAR_FEEDBACK" });

  const handleUseAbility = () => {
    if (!abilityUsed && stage) {
      dispatch({ type: "USE_ABILITY" });
      dispatch({ type: "SET_AURA_MESSAGE", message: stage.narration });
    }
  };

  const handleDismissReward = () => {
    if (currentLevel) dispatch({ type: "COMPLETE_LEVEL", levelId: currentLevel.id });
    dispatch({ type: "DISMISS_REWARD" });
    dispatch({ type: "RESET_QUEST" });
    router.push("/dashboard");
  };

  const renderChallenge = () => {
    if (!stage) return null;
    const disabled = challengeAnswered;
    const { challenge } = stage;
    switch (challenge.type) {
      case "flashcard":
        return <FlashcardChallenge challenge={challenge} onCorrect={handleCorrect} onWrong={handleWrong} disabled={disabled} />;
      case "sequence":
        return <SequenceChallenge challenge={challenge} onCorrect={handleCorrect} onWrong={handleWrong} disabled={disabled} />;
      case "fillblank":
        return <FillBlankChallenge challenge={challenge} onCorrect={handleCorrect} onWrong={handleWrong} disabled={disabled} />;
      case "mcq":
        return <McqChallenge challenge={challenge} onCorrect={handleCorrect} onWrong={handleWrong} disabled={disabled} />;
      case "boss-argument":
        return <BossArgumentChallenge challenge={challenge} onCorrect={handleCorrect} onWrong={handleWrong} disabled={disabled} />;
      default:
        return null;
    }
  };

  return (
    <div className={`flex flex-col lg:flex-row h-screen bg-surface-base overflow-hidden relative font-sans transition-transform duration-100 ${showDamageFlash ? "animate-[shake_0.3s_ease-in-out]" : ""}`}>

      {/* ─── LEFT PANE ─── */}
      <div className="flex-[3] flex flex-col relative z-10 overflow-y-auto">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-surface-base to-surface-base pointer-events-none" />

        {/* Top Bar */}
        <div className="flex items-center justify-between p-4 lg:p-6 relative z-10">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                <ChevronLeftIcon className="w-6 h-6" />
              </Button>
            </Link>
            {currentLevel && (
              <div className="flex items-center gap-3">
                <span className="text-2xl">{currentLevel.icon}</span>
                <div>
                  <h1 className="text-white font-black text-lg leading-tight">{currentLevel.name}</h1>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.15em]">
                    Stage {currentStage + 1} / {totalStagesForLevel}{stage ? ` — ${stage.name}` : ""}
                  </p>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            <Badge variant="warning">
              <StarIcon className="w-3.5 h-3.5" />
              {xpEarned} XP
            </Badge>
            <Badge variant="destructive">
              <HeartIcon className="w-3.5 h-3.5" />
              {lives} Lives
            </Badge>
          </div>
        </div>

        {/* 3D Battle Scene */}
        {battle && (
          <div className="px-4 lg:px-6 relative z-10">
            <Suspense fallback={<BattleLoading />}>
              <BattleScene3D battle={battle} heroIcon={state.hero.icon} />
            </Suspense>
          </div>
        )}

        {/* Stage Progress Bar */}
        <div className="flex items-center gap-2 px-4 lg:px-6 my-4 relative z-10">
          {Array.from({ length: totalStagesForLevel }).map((_, i) => (
            <div key={i} className="flex-1">
              <Progress
                value={i < currentStage ? 100 : i === currentStage ? 50 : 0}
                max={100}
                variant={i < currentStage ? "health" : "default"}
                className="h-2"
              />
            </div>
          ))}
        </div>

        {/* Challenge Area */}
        <div className="flex-1 flex items-center justify-center px-4 lg:px-6 pb-6 relative z-10">
          <AnimatePresence mode="wait">
            {stage && !showStageTransition && (
              <motion.div
                key={`challenge-${currentStage}`}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="w-full max-w-3xl"
              >
                {renderChallenge()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Continue Button */}
        <AnimatePresence>
          {challengeAnswered && !showReward && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-center pb-6 relative z-10"
            >
              <Button
                variant={lastAnswerCorrect ? "game" : "outline"}
                size="lg"
                onClick={handleNextStage}
                className="px-16 text-xl"
              >
                {currentStage + 1 >= totalStagesForLevel ? "🏆 CLAIM VICTORY" : "CONTINUE →"}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── RIGHT PANE ─── */}
      <div className="hidden lg:flex w-[340px] bg-surface-base/95 backdrop-blur-2xl border-l-[3px] border-indigo-900/50 flex-col p-6 relative z-20 shadow-[-20px_0_60px_rgba(0,0,0,0.6)] shrink-0 overflow-y-auto custom-scrollbar">
        {/* Aura Companion */}
        <div className="flex items-center gap-3 mb-5">
          <div className="relative">
            <div className={`absolute inset-0 rounded-full blur-[10px] opacity-40 aura-pulse ${lastAnswerCorrect === true ? "bg-cyan-400" : lastAnswerCorrect === false ? "bg-plasma-500" : "bg-indigo-500"}`} />
            <AuraAvatar size="sm" mode={lastAnswerCorrect === true ? "celebrate" : lastAnswerCorrect === false ? "think" : "idle"} />
          </div>
          <div>
            <h3 className="text-white font-black text-sm">Aura the Guide</h3>
            <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30">Tactical AI</Badge>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {(hintVisible || lastAnswerCorrect !== null) && (
            <motion.div
              key={`msg-${currentStage}-${String(lastAnswerCorrect)}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Card className={`mb-5 border-[2px] shadow-lg relative overflow-hidden ${
                lastAnswerCorrect === true
                  ? "border-cyan-400/50 bg-cyan-900/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                  : lastAnswerCorrect === false
                  ? "border-plasma-500/50 bg-plasma-900/20 shadow-[0_0_20px_rgba(217,70,239,0.2)]"
                  : "border-indigo-500/30 bg-indigo-900/20"
              }`}>
                <CardContent className="p-4 relative z-10">
                  <p className={`text-sm font-medium leading-relaxed ${
                    lastAnswerCorrect === true ? "text-cyan-200" : lastAnswerCorrect === false ? "text-plasma-200" : "text-indigo-200"
                  }`}>
                    <SparklesIcon className="w-4 h-4 text-yellow-400 inline mr-1.5" />
                    {lastAnswerCorrect === true
                      ? "Brilliant strike! The enemy staggers from your knowledge!"
                      : lastAnswerCorrect === false
                      ? "The enemy strikes back! Don't worry — learn and grow stronger."
                      : auraMessage || (stage?.narration ?? "")}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enemy Info */}
        {battle && (
          <Card className="mb-5 border-plasma-500/30 bg-plasma-950/20 shadow-[0_0_20px_rgba(217,70,239,0.1)]">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl drop-shadow-[0_0_10px_rgba(255,255,255,0.4)]">{battle.enemyIcon}</span>
                <div>
                  <p className="text-plasma-400 text-[10px] font-black uppercase tracking-widest">Enemy</p>
                  <p className="text-white font-black">{battle.enemyName}</p>
                </div>
              </div>
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-1.5">
                <span className="text-plasma-400">HP</span>
                <span className="text-plasma-100/70">{battle.enemyHP}/{battle.enemyMaxHP}</span>
              </div>
              <Progress value={battle.enemyHP} max={battle.enemyMaxHP} variant="enemy" className="h-2 shadow-inner" />
            </CardContent>
          </Card>
        )}

        {/* Level Rewards */}
        {currentLevel && (
          <Card className="mb-5 border-yellow-500/20 bg-yellow-950/10">
            <CardContent className="p-4">
              <p className="text-yellow-500/70 text-[10px] font-black uppercase tracking-widest mb-2">Level Rewards</p>
              <div className="flex items-center gap-2">
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/50">
                  <StarIcon className="w-3.5 h-3.5 mr-1" />
                  {currentLevel.rewards.xp} XP
                </Badge>
                {currentLevel.rewards.loreFragment && (
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/50">📜 {currentLevel.rewards.loreFragment.name}</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex-1" />

        {/* Ability Button */}
        <Button
          variant={abilityUsed ? "ghost" : "outline"}
          onClick={handleUseAbility}
          disabled={abilityUsed}
          className={`w-full ${!abilityUsed ? "border-indigo-500/50 text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.15)]" : ""}`}
        >
          <ShieldCheckIcon className="w-5 h-5" />
          {abilityUsed ? "Ability Cooldown" : `Use ${equippedAbility?.name || "Ability"}`}
        </Button>
      </div>

      {/* ─── OVERLAYS ─── */}
      <AnimatePresence>
        {showStageTransition && stage && (
          <StageTransition stage={stage} stageNumber={currentStage} totalStages={totalStagesForLevel} onComplete={handleDismissTransition} />
        )}
      </AnimatePresence>

      <XpPopup popup={showXpPopup} onDone={handleClearFeedback} />
      <DamageFlash active={showDamageFlash} onDone={handleClearFeedback} />

      {/* Victory Overlay */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.5, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="w-full max-w-2xl"
            >
              <Card className="border-4 border-green-500 bg-gradient-to-br from-slate-800 to-green-950/30 p-8 lg:p-12 text-center relative overflow-hidden">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-32 -right-32 w-96 h-96 bg-green-500/15 rounded-full blur-[100px] pointer-events-none" />

                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-28 h-28 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center border-8 border-white/20 shadow-[0_0_60px_rgba(34,197,94,0.4)] mx-auto mb-8"
                >
                  <span className="text-5xl">⚔️</span>
                </motion.div>

                <h2 className="text-4xl lg:text-5xl font-black text-white mb-2">ENEMY DEFEATED!</h2>
                <p className="text-green-400 font-bold text-lg tracking-[0.2em] uppercase mb-8">{currentLevel?.name || "Level Complete"}</p>

                <div className="flex items-center gap-6 justify-center mb-10">
                  <Card className="p-4 text-center border-yellow-500/20">
                    <span className="text-yellow-400 font-black text-2xl">{xpEarned}</span>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-wider mt-1">XP Earned</p>
                  </Card>
                  <Card className="p-4 text-center border-red-500/20">
                    <span className="text-red-400 font-black text-2xl">{lives}</span>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-wider mt-1">Lives Left</p>
                  </Card>
                  <Card className="p-4 text-center border-green-500/20">
                    <span className="text-green-400 font-black text-2xl">{state.stageResults.filter(r => r.passed).length}/{totalStagesForLevel}</span>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-wider mt-1">Perfect</p>
                  </Card>
                </div>

                {currentLevel?.rewards.loreFragment && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <Card className="mb-8 border-indigo-500/30 bg-indigo-900/20 p-5 flex items-center gap-4 justify-center">
                      <span className="text-4xl">📜</span>
                      <div className="text-left">
                        <p className="text-indigo-300 font-bold text-sm">Lore Fragment Acquired!</p>
                        <p className="text-white font-black text-lg">{currentLevel.rewards.loreFragment.name}</p>
                      </div>
                    </Card>
                  </motion.div>
                )}

                <Button variant="game" size="lg" onClick={handleDismissReward} className="w-full max-w-md mx-auto text-xl py-6">
                  RETURN TO REALM MAP
                </Button>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
