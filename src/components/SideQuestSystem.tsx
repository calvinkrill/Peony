import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useGarden } from "./GardenContext";
import { 
  Camera, Flame, Trophy, Check, RefreshCcw, Image as ImageIcon, Sparkles, Plus, AlertCircle, RefreshCw, LogIn, Calendar, Star, FileImage, Eye, X
} from "lucide-react";
import { triggerHeartBurst } from "./FloatingHearts";
import { getMoodTheme } from "../lib/moodConfig";

export default function SideQuestSystem() {
  const { state, completeQuest, skipQuest, forceRefreshQuest } = useGarden();
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(state.currentQuest.proofImage || null);
  const [activeTab, setActiveTab] = useState<"active" | "history">("active");
  const [selectedProof, setSelectedProof] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentMood = state.currentMood || "Peaceful";
  const theme = getMoodTheme(currentMood);

  // Read uploaded image to cache in localStorage base64
  const handleImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file as proof! 💕");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setPreviewUrl(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleImageFile(e.target.files[0]);
    }
  };

  const submitProof = (e: React.MouseEvent) => {
    if (!previewUrl) return;

    triggerHeartBurst(e, 25, ["⭐", "🔥", "🥰", "🧁", "✨"]);
    completeQuest(previewUrl);
  };

  const handleRollNew = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 10, ["🎲"]);
    setPreviewUrl(null);
    skipQuest();
  };

  const handleForceRoller = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 8, ["🌀"]);
    setPreviewUrl(null);
    forceRefreshQuest();
  };

  // Determine affection state name based on global levels
  const getAffectionTitle = (level: number) => {
    if (level >= 90) return "Twin Flames ♾️💞";
    if (level >= 70) return "Peony's Eternal Guardian 🛡️";
    if (level >= 55) return "Budding Adoration 🌸";
    if (level >= 35) return "Warm Cozy Heart ☕";
    if (level >= 20) return "Gentle Friendship 🌱";
    return "Seedling Sprouts 🌰";
  };

  const history = state.completedQuests || [];

  return (
    <div className="flex flex-col text-left py-1 pl-1 w-full relative">
      <div className={`transition-all duration-700 p-4 rounded-xl border ${theme.bgCard}`}>
        
        {/* State Trackers Strip */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {/* Flame streak */}
          <div className={`transition-all duration-500 bg-black/30 border ${theme.border} p-3 rounded-lg text-center flex flex-col justify-center`}>
            <div className={`flex items-center justify-center gap-1 ${theme.textPrimary} mb-1`}>
              <Flame className={`h-4.5 w-4.5 fill-current ${state.questStreak > 0 ? "animate-pulse" : ""}`} />
              <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold text-white/80">Quest Streak</span>
            </div>
            <span className={`font-mono text-xl font-black ${theme.textAccent}`}>
              {state.questStreak} {state.questStreak > 0 ? "🔥" : ""}
            </span>
          </div>

          {/* Affection level */}
          <div className={`transition-all duration-500 bg-black/30 border ${theme.border} p-3 rounded-lg text-center flex flex-col justify-center col-span-2`}>
            <div className={`flex items-center justify-center gap-1 ${theme.textPrimary} mb-0.5`}>
              <Trophy className="h-4 w-4 fill-current" />
              <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold text-white/80">Affection Bond</span>
            </div>
            
            <div className="flex flex-col items-center">
              <span className={`font-serif text-xs font-black ${theme.textAccent}`}>
                {getAffectionTitle(state.affectionLevel)}
              </span>
              
              {/* Heart progress micro bar */}
              <div className="w-full h-1 bg-black/60 rounded-full mt-1.5 overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${theme.primary === "blue" ? "from-blue-500 to-cyan-400" : theme.primary === "orange" ? "from-orange-500 to-red-400" : theme.primary === "teal" ? "from-teal-500 to-emerald-450" : theme.primary === "purple" ? "from-purple-500 to-violet-400" : theme.primary === "amber" ? "from-amber-400 to-orange-450" : theme.primary === "indigo" ? "from-indigo-500 to-purple-400" : "from-pink-500 to-rose-400"}`}
                  style={{ width: `${state.affectionLevel}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Local Tab Navigators for Active Quest vs Completed Portfolio */}
        <div className={`flex border-b ${theme.border} mb-6 pb-0.5 text-xs font-bold font-mono tracking-wide`}>
          <button 
            onClick={() => setActiveTab("active")}
            className={`flex-1 py-2 text-center transition-all border-b-2 uppercase flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "active" 
                ? `border-${theme.primary === "pink" ? "pink" : theme.primary}-400 text-white` 
                : "border-transparent text-rose-350 hover:text-rose-100"
            }`}
          >
            🕹️ Active Challenge
          </button>
          
          <button 
            onClick={(e) => {
              triggerHeartBurst(e, 8, ["📜", "📸"]);
              setActiveTab("history");
            }}
            className={`flex-1 py-2 text-center transition-all border-b-2 uppercase flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "history" 
                ? `border-${theme.primary === "pink" ? "pink" : theme.primary}-400 text-white` 
                : "border-transparent text-rose-350 hover:text-rose-100"
            }`}
          >
            📜 Completed Archives ({history.length})
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "active" ? (
            <motion.div
              key="active-quest"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              {/* Current Quest Showcase */}
              <div className={`relative border-2 ${theme.border} rounded-2xl p-5 bg-black/35 overflow-hidden`}>
                {state.currentQuest.isRare && (
                  <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-950 font-mono text-[8.5px] uppercase tracking-widest font-black px-4 py-1 rounded-bl-xl shadow flex items-center gap-1">
                    <Sparkles className="h-3 w-3 fill-yellow-950/20" /> Rare Gold
                  </div>
                )}

                <div className="mb-2">
                  <span className={`text-[9px] font-mono tracking-widest uppercase font-extrabold px-2.5 py-1 rounded-full border ${theme.badge}`}>
                    {state.currentQuest.isRare ? "⭐ Rare Challenge" : "🎮 Daily Quest"}
                  </span>
                </div>

                <h3 className={`font-serif text-lg font-black leading-tight mt-3 ${theme.textHeading}`}>
                  {state.currentQuest.title}
                </h3>
                
                <p className="text-xs mt-1.5 font-serif leading-relaxed max-w-lg text-white/80">
                  {state.currentQuest.description}
                </p>

                <div className={`mt-4 flex flex-col gap-1 text-[10px] font-mono ${theme.textSecondary} bg-white/5 p-2 rounded.5 border border-white/5`}>
                  <div>🎁 Coin Reward: <span className="text-amber-400 font-bold">{state.currentQuest.isRare ? "45" : "25"} coins</span></div>
                  <div>🌸 Growth multiplier: <span className="text-pink-400 font-bold">{state.currentQuest.isRare ? "+40% all flowers" : "+25% all flowers"}</span></div>
                </div>

                {/* SKIP & COOLDOWN TRIGGERS */}
                {!state.currentQuest.isCompleted && (
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={(e) => handleRollNew(e)}
                      className="px-3 py-1 bg-black/40 hover:bg-black/80 text-[10px] text-pink-300 font-mono border border-pink-400/20 hover:border-pink-300 rounded-lg cursor-pointer transition-all uppercase flex items-center gap-1"
                      title="Skip this quest for a new random selection"
                    >
                      <RefreshCcw className="h-3 w-3" /> Skip Quest
                    </button>

                    <button
                      onClick={(e) => handleForceRoller(e)}
                      className="px-3 py-1 bg-black/20 hover:bg-black/45 text-[9px] text-zinc-400/80 font-mono border border-white/10 rounded-lg cursor-pointer transition-all uppercase flex items-center gap-1"
                      title="Shuffle queue randomly"
                    >
                      <RefreshCw className="h-3 w-3" /> Fast Shuffle
                    </button>
                  </div>
                )}

                {/* THE PHOTO PROOF ATTACHMENT BOX */}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <h4 className={`text-[10px] font-mono uppercase tracking-widest ${theme.textPrimary} font-bold mb-3 flex items-center gap-1`}>
                    <Camera className="h-4 w-4" /> Proof Requirement: Submit Photo
                  </h4>

                  <AnimatePresence mode="wait">
                    {state.currentQuest.isCompleted ? (
                      /* COMPLETED ACTIVE SCREEN */
                      <motion.div 
                        key="completed-screen"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 bg-emerald-950/30 border border-emerald-500/25 rounded-xl text-center flex flex-col items-center justify-center relative overflow-hidden"
                      >
                        <div className="absolute top-1 right-1 text-[8px] font-mono text-emerald-450 bg-emerald-950 px-2 py-0.5 rounded uppercase font-bold">
                          Logged Proof
                        </div>

                        {state.currentQuest.proofImage ? (
                          <div className="relative mb-3 w-28 h-28 rounded-xl overflow-hidden border border-emerald-500/20 shadow-md">
                            <img 
                              src={state.currentQuest.proofImage} 
                              alt="Submitted Quest Proof" 
                              className="w-full h-full object-cover filter saturate-[1.1]"
                            />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-emerald-900/35 flex items-center justify-center mb-2">
                            <Check className="h-5 w-5 text-emerald-400" />
                          </div>
                        )}

                        <h5 className="font-serif text-sm font-black text-emerald-300">Quest Accomplished! ⭐</h5>
                        <p className="text-[10px] font-mono text-emerald-400 mt-1 max-w-xs leading-relaxed">
                          Your coins were added & your flowers completed a beautiful growth cycle. Roll a fresh one or view your history archives!
                        </p>

                        <button
                          onClick={(e) => handleForceRoller(e)}
                          className="mt-3 px-3 py-1 bg-emerald-400/20 text-[9px] font-mono uppercase tracking-wider font-bold text-emerald-300 rounded border border-emerald-400/30 hover:bg-emerald-400/30 cursor-pointer"
                        >
                          Roll New Quest (+25c again) 🕹️
                        </button>
                      </motion.div>
                    ) : (
                      /* IN PROGRESS AND PREVIEW DROPAREA */
                      <motion.div 
                        key="uploader-droparea"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        {previewUrl ? (
                          /* PREVIEW IMAGE ACTIVE */
                          <div className="flex flex-col items-center bg-black/40 p-4 rounded-xl border border-white/10">
                            <div className="relative w-40 h-40 rounded-xl overflow-hidden shadow-lg border border-white/20 mb-3">
                              <img 
                                src={previewUrl} 
                                alt="Proof Preview" 
                                className="w-full h-full object-cover"
                              />
                              <button
                                onClick={() => setPreviewUrl(null)}
                                className="absolute top-1.5 right-1.5 p-1 bg-black/80 hover:bg-black text-white rounded-full text-xs shadow cursor-pointer border border-white/10"
                              >
                                ✕
                              </button>
                            </div>

                            <div className="flex gap-2">
                              <button
                                onClick={() => setPreviewUrl(null)}
                                className="px-3 py-1.5 border border-white/10 text-[9px] font-mono text-zinc-400 hover:text-white uppercase rounded-lg cursor-pointer"
                              >
                                Change Photo
                              </button>

                              <button
                                onClick={submitProof}
                                className={`px-4 py-1.5 bg-gradient-to-r ${theme.gradientBtn} text-white font-mono text-[9px] uppercase tracking-widest font-black rounded-lg transition-all cursor-pointer shadow`}
                              >
                                Submit Proof & Claim Rewards ✨
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* DRAG AND DROP PORTAL */
                          <div
                            onDragEnter={handleDrag}
                            onDragOver={handleDrag}
                            onDragLeave={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                              dragActive 
                                ? `border-${theme.primary}-400 bg-black/50 shadow-inner` 
                                : `border-white/10 bg-black/15 ${theme.borderHover}`
                            }`}
                          >
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                            />

                            <div className="w-10 h-10 rounded-full bg-black/30 border border-white/5 flex items-center justify-center mx-auto mb-2 text-zinc-400">
                              <ImageIcon className={`h-5 w-5 ${theme.textPrimary}`} />
                            </div>

                            <p className="text-[11px] font-mono text-zinc-300">
                              Drag and drop your photo proof, or <span className={`${theme.textPrimary} font-bold underline`}>browse files</span>
                            </p>
                            
                            <p className="text-[9.5px] text-zinc-500 mt-1 max-w-sm mx-auto">
                              Take a screenshot, photo of your morning snack, or self-care task proof to trigger automated reward cycle approval!
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </motion.div>
          ) : (
            /* DEDICATED HISTORY PORTFOLIO DASHBOARD */
            <motion.div
              key="history-dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className={`text-xs font-serif font-bold ${theme.textHeading} flex items-center gap-1.5`}>
                  <span>🏛️</span> Quest Gallery Portfolio
                </h4>
                <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                  {history.length} quests completed
                </p>
              </div>

              {history.length === 0 ? (
                <div className="border border-dashed border-white/10 rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[180px]">
                  <FileImage className="h-8 w-8 text-zinc-650 mb-2 animate-pulse" />
                  <p className="font-serif text-xs text-rose-205">No completed quests cataloged yet</p>
                  <p className="text-[10px] text-zinc-550 mt-1 max-w-xs font-mono">
                    Once you attach verification photos to any active daily quest, they will appear in this dedicated dashboard!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1 scrollbar-thin">
                  {history.map((quest) => (
                    <div 
                      key={quest.id}
                      className={`p-3 bg-black/40 border ${theme.border} rounded-xl shadow-md flex flex-col justify-between hover:border-white/20 transition-all group`}
                    >
                      <div className="space-y-1.5 text-left">
                        {/* Upper meta information */}
                        <div className="flex justify-between items-center text-[8.5px] font-mono text-zinc-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-2.5 w-2.5 text-zinc-550" />
                            {new Date(quest.completedAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                          </span>
                          
                          {quest.isRare ? (
                            <span className="text-yellow-405 font-bold uppercase flex items-center gap-0.5">
                              <Star className="h-2 w-2 fill-current" /> Rare Gold
                            </span>
                          ) : (
                            <span className="text-zinc-500 uppercase">Standard</span>
                          )}
                        </div>

                        {/* Title & info description */}
                        <h4 className="font-serif text-xs font-bold text-rose-100 group-hover:text-white transition-colors">
                          {quest.title}
                        </h4>
                        
                        <p className="text-[10px] text-zinc-400 line-clamp-2 leading-relaxed font-serif italic">
                          "{quest.description}"
                        </p>
                      </div>

                      {/* Display image proof thumbnail if present */}
                      {quest.proofImage && (
                        <div className="relative mt-3 aspect-video rounded-lg overflow-hidden border border-white/5 bg-black/80 flex items-center justify-center group-hover:border-white/15">
                          <img 
                            src={quest.proofImage} 
                            alt={quest.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1 pointer-events-none">
                            <button
                              onClick={() => setSelectedProof(quest.proofImage || null)}
                              className="px-2.5 py-1 bg-black/70 border border-white/15 rounded text-[8.5px] font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1 pointer-events-auto"
                            >
                              <Eye className="h-2.5 w-2.5 text-pink-400" /> View Larger Proof
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Coins details */}
                      <div className="flex justify-between items-center mt-3 pt-2 border-t border-white/5 text-[9px] font-mono">
                        <span className="text-zinc-500">Earnings acquired</span>
                        <span className="text-amber-400 font-bold flex items-center gap-0.5">
                          🪙 +{quest.isRare ? "45" : "25"} coins
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* LIGHTBOX FOR RECENT PROOFS */}
      <AnimatePresence>
        {selectedProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 flex flex-col justify-center items-center z-50 p-4"
            onClick={() => setSelectedProof(null)}
          >
            {/* Close trigger button */}
            <button
              onClick={() => setSelectedProof(null)}
              className="absolute top-4 right-4 bg-zinc-900 border border-white/10 p-2.5 rounded-full text-rose-300 hover:text-white transition-all cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Media Box */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="w-full max-w-2xl max-h-[80vh] bg-zinc-950 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedProof} 
                alt="Quest Proof Maximized" 
                className="w-full max-h-[80vh] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
