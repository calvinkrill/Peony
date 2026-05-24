import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useGarden } from "./GardenContext";
import { getMoodTheme } from "../lib/moodConfig";
import { 
  Flower, Sparkles, Droplet, Sprout, Heart, Coins, ShoppingBag, Gift, AlertCircle, RefreshCw 
} from "lucide-react";
import { triggerHeartBurst } from "./FloatingHearts";

export default function EmotionGarden() {
  const { state, plantEmotion, waterPlant, buyDecoration } = useGarden();
  const [inputText, setInputText] = useState("");
  const [selectedFlower, setSelectedFlower] = useState<"Peony" | "Rose" | "Daisy" | "Lotus" | "Tulip" | "Lavender">("Peony");
  const [currentView, setCurrentView] = useState<"garden" | "shop">("garden");
  const [successMsg, setSuccessMsg] = useState("");
  
  // Interactive Step-by-Step Planting States
  const [plantingStep, setPlantingStep] = useState<number>(1);
  const [chosenBlessing, setChosenBlessing] = useState<string>("Release 🌬️");
  const [customWish, setCustomWish] = useState<string>("");

  const currentMood = state.currentMood || "Peaceful";
  const theme = getMoodTheme(currentMood);

  const executePlantingRitual = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const finalBlessing = chosenBlessing === "Custom ✨" ? (customWish.trim() || "Blessed with Sweet Wishes") : chosenBlessing;
    const fullMessage = `${inputText.trim()} [${finalBlessing}]`;
    
    plantEmotion(fullMessage, selectedFlower);
    setInputText("");
    setCustomWish("");
    setChosenBlessing("Release 🌬️");
    setPlantingStep(1);
    
    // Sparkle confetti effect
    triggerHeartBurst(e, 30, ["🌱", "✨", "🌸", "💖", "💧", "☀️", "🌈"]);
    setSuccessMsg(`Your dream ${selectedFlower} seed has been planted! Released and sowed successfully. 🌸 watch it sprout into beautiful stars!`);
    setTimeout(() => setSuccessMsg(""), 5000);
  };

  // Helper to render flower visuals based on stage
  const renderFlowerVisual = (flowerType: string, stage: string, activeTheme: any, index: number) => {
    // Determine colors
    const colors = {
      Peony: "text-pink-400 stroke-pink-500 fill-pink-100/30",
      Rose: "text-rose-500 stroke-rose-600 fill-rose-100/30",
      Daisy: "text-amber-300 stroke-amber-400 fill-amber-50/20",
      Lotus: "text-violet-400 stroke-violet-500 fill-violet-100/30",
      Tulip: "text-orange-400 stroke-orange-500 fill-orange-105/30",
      Lavender: "text-purple-400 stroke-purple-500 fill-purple-100/30"
    }[flowerType as "Peony" | "Rose" | "Daisy" | "Lotus" | "Tulip" | "Lavender"] || "text-rose-400";

    const pulseClass = stage === "Rare Glowing Flower" ? "animate-pulse" : "";

    return (
      <div className="relative w-20 h-20 flex items-center justify-center mx-auto">
        {/* Glow halo for glowing stages */}
        {stage === "Rare Glowing Flower" && (
          <motion.div 
            className="absolute inset-x-0 w-24 h-24 bg-pink-400/40 rounded-full filter blur-xl mix-blend-screen"
            animate={{ 
              scale: [1, 1.25, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
          />
        )}

        <AnimatePresence mode="wait">
          {stage === "Seed" && (
            <motion.div
              key="seed"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative"
            >
              <div className="w-6 h-6 rounded-full bg-amber-900 border-2 border-amber-950 flex items-center justify-center shadow">
                <span className="text-[10px] select-none">🌰</span>
              </div>
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-4 h-1.5 bg-black/40 rounded-full filter blur-xs" />
            </motion.div>
          )}

          {stage === "Sprout" && (
            <motion.div
              key="sprout"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="flex flex-col items-center justify-center"
            >
              <Sprout className="h-10 w-10 text-emerald-400 stroke-emerald-500 animate-bounce-slow" />
              <div className="w-6 h-1 bg-black/40 rounded-full filter blur-xs mt-1" />
            </motion.div>
          )}

          {stage === "Bloom" && (
            <motion.div
              key="bloom"
              initial={{ scale: 0.7, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              className="flex flex-col items-center justify-center"
            >
              <Flower className={`h-11 w-11 ${colors}`} />
              <div className="w-8 h-1 bg-black/40 rounded-full filter blur-xs mt-1" />
            </motion.div>
          )}

          {stage === "Rare Glowing Flower" && (
            <motion.div
              key="rare"
              initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
              animate={{ 
                scale: [1, 1.05, 1], 
                opacity: 1, 
                rotate: [0, 5, -5, 0] 
              }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ 
                rotate: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
              className="flex flex-col items-center justify-center relative"
            >
              <span className="absolute -top-3 left-1 text-[10px] animate-bounce text-yellow-300 drop-shadow">✨</span>
              <Flower className={`h-14 w-14 ${colors} ${pulseClass} drop-shadow-[0_0_12px_rgba(244,63,94,0.75)]`} />
              <div className="w-10 h-1.5 bg-black/45 rounded-full filter blur-xs mt-1" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  // Check if active decorations are bought
  const ownsLights = state.decorations.find(d => d.id === "lights")?.purchased;
  const ownsTeddy = state.decorations.find(d => d.id === "puppy")?.purchased;
  const ownsSky = state.decorations.find(d => d.id === "sky")?.purchased;
  const ownsFrog = state.decorations.find(d => d.id === "frog")?.purchased;
  const ownsSwing = state.decorations.find(d => d.id === "swing")?.purchased;

  return (
    <div className="flex flex-col text-left py-1 pr-1 w-full relative min-h-[480px]">
      
      {/* Garden ambient stars/sky wrapper */}
      {ownsSky && (
        <div className="absolute inset-0 bg-indigo-950/25 backdrop-blur-xs rounded-2xl border border-indigo-400/20 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-4 left-10 w-1 h-1 bg-white rounded-full animate-ping" />
          <div className="absolute top-1/3 right-12 w-1.5 h-1.5 bg-yellow-250 rounded-full animate-pulse" />
          <div className="absolute bottom-6 left-1/4 w-1 h-1 bg-pink-350 rounded-full animate-pulse" />
          <div className="absolute top-2/3 left-1/2 w-0.5 h-0.5 bg-white rounded-full" />
        </div>
      )}

      {/* Fairy Lights draping decoration */}
      {ownsLights && (
        <div className="absolute top-1 left-4 right-4 flex justify-between z-10 pointer-events-none px-2">
          {[...Array(9)].map((_, i) => (
            <motion.div 
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-yellow-300 shadow-[0_0_8px_rgba(253,224,71,0.8)] filter drop-shadow border border-white"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1 + Math.random(), repeat: Infinity }}
            />
          ))}
        </div>
      )}

      {/* Main Card View */}
      <div className="z-10 flex flex-col h-full">
        {/* Header Ribbon */}
        <div className="flex justify-between items-center mb-6 bg-white/5 backdrop-blur-md p-3 rounded-xl border border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌸</span>
            <div>
              <h4 className="font-serif text-sm font-black text-white">Emotion Garden</h4>
              <p className={`text-[10px] font-mono ${theme.textPrimary}`}>Convert heavy worries into glowing stardust</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Currency Tracker */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-950/40 border border-amber-500/30 rounded-full text-xs text-amber-300 font-mono font-bold shadow-inner">
              <Coins className="h-3.5 w-3.5 text-amber-400 animate-spin-slow fill-amber-300/10" />
              <span>{state.coins}</span>
              <span className="text-[9px] uppercase text-amber-500/80">Coins</span>
            </div>

            {/* Subsystem tabs */}
            <div className={`flex bg-black/20 p-0.5 rounded-full border border-white/5`}>
              <button
                onClick={() => setCurrentView("garden")}
                className={`px-3 py-0.5 rounded-full text-[10px] tracking-wide font-mono uppercase font-semibold transition-all cursor-pointer ${
                  currentView === "garden" 
                    ? `bg-gradient-to-r ${theme.gradientBtn} text-white shadow` 
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Plants
              </button>
              <button
                onClick={() => setCurrentView("shop")}
                className={`px-3 py-0.5 rounded-full text-[10px] tracking-wide font-mono uppercase font-semibold transition-all cursor-pointer ${
                  currentView === "shop" 
                    ? `bg-gradient-to-r ${theme.gradientBtn} text-white shadow` 
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Nursery Shop
              </button>
            </div>
          </div>
        </div>

        {currentView === "garden" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
            
            {/* Left side: Planting Interface */}
            <div className={`lg:col-span-5 p-4 rounded-xl border flex flex-col justify-between bg-black/30 ${theme.border}`}>
              <div className="flex flex-col gap-3">
                
                {/* Step 1: Reflect and Scribe */}
                {plantingStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex flex-col gap-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-1.5 text-xs font-mono uppercase font-bold ${theme.textPrimary}`}>
                        <Gift className="h-3.5 w-3.5" /> Step 1: Reflect & Scribe
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500 font-bold bg-white/5 px-2 py-0.5 rounded-full">
                        Step 1 of 4
                      </span>
                    </div>

                    <p className="text-[11.5px] text-zinc-300 leading-relaxed font-serif">
                      Write down whatever thought or emotion you're currently carrying. Whether it is a heavy worry, a tired whisper, or a sudden burst of sweet gratitude. Translating feeling into words helps release the space inside your head.
                    </p>

                    <div className="relative">
                      <textarea
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="My heart feels a little..."
                        maxLength={150}
                        className={`w-full text-xs bg-black/45 text-zinc-100 placeholder-zinc-500 p-3 rounded-xl border outline-none min-h-[90px] max-h-[140px] resize-none transition-all ${theme.borderHover}`}
                      />
                      <span className="absolute bottom-2 right-3 text-[8.5px] font-mono text-zinc-500">
                        {inputText.length}/150
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={!inputText.trim()}
                      onClick={(e) => {
                        triggerHeartBurst(e, 8, ["📝", "✨"]);
                        setPlantingStep(2);
                      }}
                      className={`py-2 text-[10px] font-mono uppercase tracking-widest bg-gradient-to-r ${theme.gradientBtn} text-white rounded-xl disabled:opacity-45 shadow-md hover:shadow-lg transition-all cursor-pointer font-bold text-center`}
                    >
                      Choose Your Flower Seed 🌱 →
                    </button>
                  </motion.div>
                )}

                {/* Step 2: Choose Seed Companion */}
                {plantingStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col gap-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-1.5 text-xs font-mono uppercase font-bold ${theme.textPrimary}`}>
                        <Sprout className="h-3.5 w-3.5" /> Step 2: Choose Seed Companion
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500 font-bold bg-white/5 px-2 py-0.5 rounded-full">
                        Step 2 of 4
                      </span>
                    </div>

                    <p className="text-[11.5px] text-zinc-300 leading-normal font-serif">
                      Every flower carries a unique frequency of comfort. Choose a companion plant to anchor your released feeling:
                    </p>

                    {/* Flower selectors with helpful theme description lists */}
                    <div className="grid grid-cols-2 gap-2 overflow-y-auto max-h-[220px] pr-1 py-1 scrollbar-thin">
                      {[
                        { id: "Peony" as const, name: "Peony", icon: "🌸", desc: "For celebrating adoration and warm connection." },
                        { id: "Rose" as const, name: "Rose", icon: "🌹", desc: "For burning anger or pain into graceful, red courage." },
                        { id: "Daisy" as const, name: "Daisy", icon: "🌼", desc: "For innocent hope and a glimpse of morning sun." },
                        { id: "Lotus" as const, name: "Lotus", icon: "🪷", desc: "For rising clean and absolute above murky waters." },
                        { id: "Tulip" as const, name: "Tulip", icon: "🌷", desc: "For sweet whispers, long-held wishes, and dreams." },
                        { id: "Lavender" as const, name: "Lavender", icon: "🪻", desc: "For restful sleep, soft breathing, and worry relief." }
                      ].map((item) => {
                        const isChosen = selectedFlower === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={(e) => {
                              triggerHeartBurst(e, 8, [item.icon]);
                              setSelectedFlower(item.id);
                            }}
                            className={`p-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between h-[82px] ${
                              isChosen
                                ? `bg-gradient-to-br from-neutral-900 via-[#120b15] to-${theme.primary === "pink" ? "rose" : theme.primary}-950 border-${theme.primary === "pink" ? "pink" : theme.primary}-450 text-white shadow`
                                : "bg-black/20 border-white/5 hover:bg-black/35 hover:border-white/10"
                            }`}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className="text-sm font-serif font-black text-white">{item.name}</span>
                              <span className="text-base select-none">{item.icon}</span>
                            </div>
                            <p className="text-[9px] text-zinc-400 font-serif leading-tight mt-1 line-clamp-2 w-full">
                              {item.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setPlantingStep(1)}
                        className="py-2 text-[10px] font-mono uppercase tracking-widest bg-white/5 border border-white/10 text-zinc-300 hover:text-white rounded-xl transition-all cursor-pointer font-bold"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          triggerHeartBurst(e, 8, ["🌱", "✨"]);
                          setPlantingStep(3);
                        }}
                        className={`py-2 text-[10px] font-mono uppercase tracking-widest bg-gradient-to-r ${theme.gradientBtn} text-white rounded-xl transition-all font-bold text-center cursor-pointer`}
                      >
                        Select Blessing →
                      </button>
                    </div>

                  </motion.div>
                )}

                {/* Step 3: Choose Soil Blessing */}
                {plantingStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex flex-col gap-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex items-center gap-1.5 text-xs font-mono uppercase font-bold ${theme.textPrimary}`}>
                        <Sparkles className="h-3.5 w-3.5" /> Step 3: Choose Soil Blessing
                      </div>
                      <span className="text-[9px] font-mono text-zinc-500 font-bold bg-white/5 px-2 py-0.5 rounded-full">
                        Step 3 of 4
                      </span>
                    </div>

                    <p className="text-[11.5px] text-zinc-300 leading-normal font-serif">
                      Let's seal this seed with a comforting energetic blessing to nourish it through development:
                    </p>

                    <div className="space-y-2">
                      {[
                        { label: "Release 🌬️", subtitle: "Surrender your distress safely into the quiet dark" },
                        { label: "Gentle Care 💤", subtitle: "Comfort tired eyes and physical/mental friction" },
                        { label: "Everlasting Joy ☀️", subtitle: "Magnify light moments and gratitude arpeggios" },
                        { label: "Still Peace 🌊", subtitle: "Quiet down internal static noise \& overthinking" },
                        { label: "Custom ✨", subtitle: "Type a personal stardust wish into the soil below" }
                      ].map((bless) => {
                        const isSelected = chosenBlessing === bless.label;
                        return (
                          <button
                            key={bless.label}
                            type="button"
                            onClick={() => setChosenBlessing(bless.label)}
                            className={`w-full p-2 py-1.5 rounded-xl border text-left transition-all flex items-center gap-3 cursor-pointer ${
                              isSelected
                                ? `bg-${theme.primary === "pink" ? "rose" : theme.primary}-950/40 border-${theme.primary === "pink" ? "pink" : theme.primary}-400/55 shadow-sm text-white`
                                : "bg-black/15 border-white/5 text-zinc-400 hover:bg-black/25"
                            }`}
                          >
                            <span className="text-base select-none">
                              {bless.label.slice(-2)}
                            </span>
                            <div className="flex-1">
                              <h5 className="text-[10.5px] font-mono uppercase tracking-wide font-black leading-none text-white">
                                {bless.label.slice(0, -3)}
                              </h5>
                              <p className="text-[8.5px] text-zinc-400 mt-0.5 leading-none">
                                {bless.subtitle}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {chosenBlessing === "Custom ✨" && (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative"
                      >
                        <input
                          type="text"
                          value={customWish}
                          onChange={(e) => setCustomWish(e.target.value.slice(0, 40))}
                          placeholder="Type your quiet wish..."
                          className={`w-full text-[10px] font-sans bg-black/45 text-white/95 placeholder-zinc-500 p-2 rounded-lg border outline-none ${theme.borderHover}`}
                        />
                      </motion.div>
                    )}

                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setPlantingStep(2)}
                        className="py-2 text-[10px] font-mono uppercase tracking-widest bg-white/5 border border-white/10 text-zinc-300 hover:text-white rounded-xl transition-all cursor-pointer font-bold"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          triggerHeartBurst(e, 8, ["💫", "✨"]);
                          setPlantingStep(4);
                        }}
                        className={`py-2 text-[10px] font-mono uppercase tracking-widest bg-gradient-to-r ${theme.gradientBtn} text-white rounded-xl transition-all font-bold text-center cursor-pointer`}
                      >
                        Prepare Soil →
                      </button>
                    </div>

                  </motion.div>
                )}

                {/* Step 4: Final Soil Sowing Ritual */}
                {plantingStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    className="flex flex-col gap-3.5 text-center"
                  >
                    <div className="flex items-center justify-between text-left">
                      <div className={`flex items-center gap-1.5 text-xs font-mono uppercase font-bold ${theme.textPrimary}`}>
                        <Droplet className="h-3.5 w-3.5" /> Step 4: Soil Sowing Ritual
                      </div>
                      <span className="text-[9px] font-mono text-zinc-400 font-bold bg-white/5 px-2 py-0.5 rounded-full">
                        Step 4 of 4
                      </span>
                    </div>

                    <p className="text-[11px] text-zinc-300 font-serif leading-normal text-left">
                      Press the buttons below to bless and moisten the magical soil before sending your seed to the flowerbed!
                    </p>

                    {/* Highly Interactive Micro-Animation Area */}
                    <div className="relative bg-black/45 border border-white/5 p-4 rounded-2xl flex flex-col items-center justify-center min-h-[125px] overflow-hidden group">
                      <div className="absolute top-2 left-2 flex items-center gap-1 text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
                        <span className="relative flex h-1.5 w-1.5 animate-pulse">
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                        </span>
                        <span>Soil Sanctuary Ready</span>
                      </div>

                      {/* Moving dust coordinates */}
                      <motion.div
                        className="absolute text-xl pointer-events-none select-none mt-1"
                        animate={{ 
                          y: [-3, 3, -3],
                          scale: [1, 1.15, 1],
                          rotate: [0, 10, -10, 0]
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      >
                        🌱
                      </motion.div>

                      {/* Soil mound details */}
                      <div className="w-16 h-2 bg-amber-950/60 rounded-full blur-xs mt-10" />

                      {/* Display specifications in typewriter aesthetic */}
                      <div className="mt-4 border-t border-white/5 pt-2. w-full text-left space-y-1 font-mono text-[8px] uppercase tracking-wider text-zinc-400">
                        <div className="truncate"><span className="text-zinc-600 font-bold select-none">💬 Emitted:</span> "{inputText}"</div>
                        <div className="flex justify-between">
                          <span><span className="text-zinc-6a font-bold select-none">🌱 Seed:</span> {selectedFlower}</span>
                          <span><span className="text-zinc-6a font-bold select-none">💎 Blessing:</span> {chosenBlessing === "Custom ✨" ? customWish || "My Wish" : chosenBlessing}</span>
                        </div>
                      </div>
                    </div>

                    {/* Cute micro-affects trigger clickers */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={(e) => triggerHeartBurst(e, 14, ["💧", "💦", "🌊"])}
                        className="py-1.5 bg-blue-950/40 hover:bg-blue-950/70 border border-blue-500/20 rounded-xl text-[9.5px] font-mono font-bold text-blue-300 transition-colors cursor-pointer flex items-center justify-center gap-1"
                      >
                        💦 Shower Water
                      </button>
                      <button
                        type="button"
                        onClick={(e) => triggerHeartBurst(e, 14, ["✨", "💫", "☀️"])}
                        className="py-1.5 bg-amber-950/40 hover:bg-amber-950/70 border border-amber-500/20 rounded-xl text-[9.5px] font-mono font-bold text-amber-300 transition-colors cursor-pointer flex items-center justify-center gap-1"
                      >
                        💫 Cast Stardust
                      </button>
                    </div>

                    {/* Actions panel */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                      <button
                        type="button"
                        onClick={() => setPlantingStep(3)}
                        className="py-2.5 text-[10px] font-mono uppercase tracking-widest bg-white/5 border border-white/10 text-zinc-300 hover:text-white rounded-xl transition-all cursor-pointer font-bold"
                      >
                        ← Back
                      </button>

                      <button
                        type="button"
                        onClick={executePlantingRitual}
                        className={`py-2.5 text-[10px] font-mono uppercase tracking-widest bg-gradient-to-r ${theme.gradientBtn} text-white rounded-xl shadow-lg shadow-pink-500/10 hover:shadow-pink-500/20 transition-all font-black text-center cursor-pointer`}
                      >
                        Sow & Scribe 🌱 (+5c)
                      </button>
                    </div>

                  </motion.div>
                )}
              </div>

              {/* Status Message Display */}
              <AnimatePresence>
                {successMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-lg flex items-start gap-2 mt-4 text-[10px] leading-relaxed font-serif text-emerald-300"
                  >
                    <AlertCircle className="h-4 w-4 animate-bounce text-emerald-400 shrink-0" />
                    <span>{successMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right side: Dynamic Flowerbed Canvas */}
            <div className={`lg:col-span-7 p-4 rounded-xl border flex flex-col justify-between relative bg-black/20 ${theme.border}`}>
              
              {/* Overlay placements for decoration models */}
              {ownsTeddy && (
                <div className="absolute bottom-3 right-4 z-10 select-none animate-bounce-slow" title="Snuggly Plushie">
                  <span className="text-3xl filter drop-shadow">🧸</span>
                </div>
              )}
              {ownsFrog && (
                <div className="absolute top-1/2 left-4 z-10 select-none" title="Little Garden Frog">
                  <span className="text-2.5xl filter drop-shadow">🐸</span>
                </div>
              )}
              {ownsSwing && (
                <div className="absolute top-4 right-10 z-10 select-none" title="Romantic Flower Swing">
                  <span className="text-4xl filter drop-shadow animate-pulse">🎡</span>
                </div>
              )}

              <div className="mb-4">
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest font-bold">
                  🌹 Peony's Soil Plot
                </span>
                <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
                  Complete Side Quests to trigger rapid bloom cascades!
                </p>
              </div>

              {state.plants.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-10 text-center border border-dashed border-white/5 bg-black/10 rounded-xl min-h-[220px]">
                  <Sprout className="h-8 w-8 text-zinc-650 animate-bounce mb-2" />
                  <h5 className="font-serif text-xs font-black text-rose-100">The plot is empty & fresh</h5>
                  <p className="text-[10px] font-sans leading-relaxed text-zinc-400 mt-1 max-w-xs">
                    Plant some heavy thoughts or sweet goals on the left pane and watch them transform into glowing stardust blossoms!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 flex-1 overflow-y-auto max-h-[280px] p-1 scrollbar-thin">
                  {state.plants.map((plt, idx) => (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      key={plt.id}
                      className="p-2 bg-black/30 border border-white/5 rounded-xl text-center relative flex flex-col justify-between hover:border-white/10 transition-all duration-300 group"
                    >
                      {/* Interactive Watering Overlay */}
                      {plt.wateringNeeded && (
                        <div className="absolute top-1 left-1.5 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </div>
                      )}

                      {/* Visual rendering of flower level states */}
                      <div className="py-2">{renderFlowerVisual(plt.species, plt.stage, theme, idx)}</div>

                      {/* Text tags */}
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono font-bold uppercase tracking-widest bg-white/5 py-0.5 px-1.5 rounded text-zinc-350 block border border-white/5 line-clamp-1">
                          {plt.stage}
                        </span>

                        <h5 className="font-serif text-[11px] font-extrabold text-white truncate px-1">
                          "{plt.title}"
                        </h5>

                        <span className="text-[8px] font-mono text-zinc-500 block">
                          Sprouted on {new Date(plt.plantedAt).toLocaleDateString(undefined, {month: "short", day: "numeric"})}
                        </span>
                      </div>

                      {/* Micro actions inside card */}
                      <button
                        onClick={(e) => {
                          triggerHeartBurst(e, 8, ["💧", "✨"]);
                          waterPlant(plt.id);
                        }}
                        className={`mt-2.5 w-full py-1 text-[9px] font-mono uppercase tracking-wide rounded-lg border font-bold text-center cursor-pointer transition-all ${
                          plt.wateringNeeded
                            ? "bg-blue-500/15 border-blue-400/30 text-blue-300 hover:bg-blue-505/25 animate-pulse"
                            : "bg-black/10 border-white/5 text-zinc-500 cursor-default"
                        }`}
                      >
                        {plt.wateringNeeded ? "Water Plant 💧(+8c)" : "Hydrated ✔"}
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

          </div>
        ) : (
          /* Nursery shop view */
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <p className="text-xs text-zinc-300 font-serif italic mb-4 max-w-xl">
                “Unlock magical companion items to customize your digital sanctuary and boost your inner peaceful vibes. Earn coins through Side Quests!”
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {state.decorations.map((deco) => (
                  <div
                    key={deco.id}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between relative overflow-hidden transition-all ${
                      deco.purchased
                        ? `bg-[#0f0b12]/30 border-${theme.primary === "pink" ? "pink" : theme.primary}-400/30 shadow-inner`
                        : `bg-black/25 border-white/5 ${theme.borderHover}`
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-2xl filter drop-shadow">{deco.emoji}</span>
                        <div>
                          <h5 className="text-[11px] font-mono uppercase tracking-wider font-extrabold text-zinc-100">
                            {deco.name}
                          </h5>
                          <span className={`text-[8px] font-mono px-1.5 py-0.2 rounded ${
                            deco.purchased ? "bg-emerald-950 font-bold text-emerald-400" : "bg-amber-955/40 text-amber-400 font-semibold border border-amber-500/20"
                          }`}>
                            {deco.purchased ? "Active ✔" : "For Sale"}
                          </span>
                        </div>
                      </div>

                      {!deco.purchased && (
                        <div className="flex items-center text-[10px] text-amber-300 font-mono font-bold bg-amber-950/40 px-1.5 py-0.5 rounded">
                          {deco.cost}c
                        </div>
                      )}
                    </div>

                    <p className="text-[10px] text-zinc-400 font-serif leading-relaxed mb-4">
                      {deco.description}
                    </p>

                    <button
                      onClick={(e) => {
                        if (state.coins >= deco.cost && !deco.purchased) {
                          triggerHeartBurst(e, 12, ["💖", "✨", "💫"]);
                          buyDecoration(deco.id);
                        }
                      }}
                      disabled={deco.purchased || state.coins < deco.cost}
                      className={`w-full py-1 text-[9px] font-mono uppercase tracking-wider rounded-lg transition-all border font-bold text-center cursor-pointer ${
                        deco.purchased
                          ? "bg-emerald-950/10 border-emerald-500/10 text-emerald-500/60 cursor-default"
                          : state.coins >= deco.cost
                          ? `bg-amber-400 border-amber-500 text-amber-950 hover:bg-amber-500 shadow`
                          : "bg-black/20 border-white/5 text-zinc-600 cursor-not-allowed"
                      }`}
                    >
                      {deco.purchased ? "Owned & Placed" : state.coins < deco.cost ? "Insufficent Funds" : `Buy Item (+${deco.cost}c)`}
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>

    </div>
  );
}
