import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AFFECTIONATE_REMINDERS } from "../lib/extraData";
import { 
  MessageSquare, Heart, X, Sparkles, Send, Mail, StickyNote, HelpCircle, 
  AlertCircle, Plus, Wifi, Battery, Home, Shield, Zap, Volume2, Info, 
  Gift, HeartHandshake, Smile, Compass, Flame 
} from "lucide-react";
import { triggerHeartBurst } from "./FloatingHearts";
import { useGarden } from "./GardenContext";
import { MOODS_DATA, getMoodTheme } from "../lib/moodConfig";

interface StickyNoteItem {
  id: string;
  text: string;
  x: number; // percentage
  y: number; // percentage
  color: string; // Tailwind background colors
}

export default function MascotCompanion() {
  const { state, changeMood, addCoins } = useGarden();
  const currentMood = state.currentMood || "Peaceful";
  const activeMoodDetail = MOODS_DATA[currentMood] || MOODS_DATA.Peaceful;
  const theme = getMoodTheme(currentMood);

  // iPhone simulated properties
  const [deviceTime, setDeviceTime] = useState("10:10");
  const [isOnline, setIsOnline] = useState(true);
  
  // Custom states
  const [activeTab, setActiveTab] = useState<"assistant" | "postits" | "control">("assistant");
  const [currentReminder, setCurrentReminder] = useState("");
  const [isCocoTapped, setIsCocoTapped] = useState(false);
  const [stickies, setStickies] = useState<StickyNoteItem[]>([]);
  const [customMsg, setCustomMsg] = useState("");
  const [islandAlert, setIslandAlert] = useState<string | null>(null);

  // Simple feedback messages
  const [assistantLogs, setAssistantLogs] = useState<string[]>([]);

  // Update real system time for iPhone simulator status bar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const mins = now.getMinutes().toString().padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12; // 12-hour format
      setDeviceTime(`${hours}:${mins} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 20000);
    return () => clearInterval(interval);
  }, []);

  // Set default initial greeting advice based on active mood
  const handleShuffleReminder = (e?: React.MouseEvent, forceCustomText?: string, isDirectcompliment?: boolean) => {
    if (e) {
      triggerHeartBurst(e, 14, ["🌟", "🧠", "🍭", "🤍", activeMoodDetail.emoji]);
      setIsCocoTapped(true);
      setTimeout(() => setIsCocoTapped(false), 600);
    }

    if (forceCustomText) {
      setCurrentReminder(forceCustomText);
      showIslandNotification("✨ Conversation updated!");
      return;
    }

    // 70% chance to show mood-themed advice, 30% general affection reminders
    if (Math.random() > 0.3 && activeMoodDetail) {
      const advices = activeMoodDetail.customAdvice;
      const rIdx = Math.floor(Math.random() * advices.length);
      setCurrentReminder(`${activeMoodDetail.emoji} "${activeMoodDetail.cocoQuote}" — Tip: ${advices[rIdx]}`);
      showIslandNotification("🍀 Coco shared advice!");
    } else {
      const idx = Math.floor(Math.random() * AFFECTIONATE_REMINDERS.length);
      setCurrentReminder(AFFECTIONATE_REMINDERS[idx]);
      showIslandNotification("🌸 Pinned care note sowed!");
    }
  };

  // Trigger floating notifications in simulated top Dynamic Island
  const showIslandNotification = (text: string) => {
    setIslandAlert(text);
    setTimeout(() => {
      setIslandAlert(null);
    }, 4500);
  };

  useEffect(() => {
    handleShuffleReminder();
    // Auto dynamic shift advice on theme swap
  }, [currentMood]);

  // Spawn random sticky note on phone workspace area
  const handleAddSticky = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 8, ["📌", "⚡"]);
    const randomMsg = AFFECTIONATE_REMINDERS[Math.floor(Math.random() * AFFECTIONATE_REMINDERS.length)];
    
    const colors = [
      "backdrop-blur-md bg-pink-950/40 border-pink-500/30 text-pink-205",
      "backdrop-blur-md bg-amber-950/40 border-amber-500/30 text-amber-205",
      "backdrop-blur-md bg-purple-950/40 border-purple-500/30 text-purple-205",
      "backdrop-blur-md bg-emerald-950/40 border-emerald-500/30 text-emerald-205",
      "backdrop-blur-md bg-cyan-950/40 border-cyan-500/30 text-cyan-205"
    ];

    const newSticky: StickyNoteItem = {
      id: `sticky-${Date.now()}`,
      text: randomMsg,
      x: 5 + Math.random() * 55,
      y: 12 + Math.random() * 45,
      color: colors[Math.floor(Math.random() * colors.length)]
    };

    setStickies((prev) => [...prev, newSticky]);
    showIslandNotification("📌 Sticky Post-it pinned!");
  };

  // Perform quick automated conversation starter commands
  const triggerConversationStarter = (e: React.MouseEvent, type: "smile" | "status" | "compliment" | "spell") => {
    triggerHeartBurst(e, 15, ["🫧", "🌸", "✨", "🤍", "🐰"]);
    
    if (type === "smile") {
      const lines = [
        "Did you know that your smile is literally like warm sunshine cutting through rain clouds? Please take a tiny deep rest today! 😊",
        "🐰 Coco is hugging you tightly through the Wi-Fi! You are doing incredibly well. Give yourself minor credits!",
        "You are worthy of beautiful, quiet moments, Peony. May your tea be sweet and your posture relaxed! 🌸"
      ];
      handleShuffleReminder(undefined, lines[Math.floor(Math.random() * lines.length)]);
    } else if (type === "status") {
      const alivePlants = state.plants.length;
      handleShuffleReminder(
        undefined, 
        `🌱 Your Sweet Sanctuary is thriving beautifully! You have sowed ${alivePlants} emotion-flowerbeds. Affection level is at ${state.affectionLevel}%! 🕊️ Keep sifting!`
      );
    } else if (type === "compliment") {
      const lines = [
        "I love how patient and sweet your spirit is. The universe is happy you are here! 🌟",
        "Your capacity to feel deeply, translate thoughts into seedlings, is a rare form of magic. 🪄",
        "Whatever is on your shoulders tonight, you have the quiet grace of a blooming garden to overcome it."
      ];
      handleShuffleReminder(undefined, lines[Math.floor(Math.random() * lines.length)]);
    } else {
      // Cast spell: Burst hearts and shower coins
      triggerHeartBurst(e, 35, ["🌸", "🪙", "🌈", "✨", "💖"]);
      addCoins(15);
      handleShuffleReminder(undefined, "🪄 *Swoosh!* Puffed stardust over the screen! I sowed +15 bonus coins for Peony! 🪙🍬");
    }
  };

  // Direct trigger button for screen appreciation letter
  const dispatchHiddenMessageTrigger = (e: React.MouseEvent) => {
    triggerHeartBurst(e, 30, ["✨", "🗝️", "🔥", "🔮", "🌈"]);
    window.dispatchEvent(new Event("trigger_hidden_message"));
    showIslandNotification("🗝️ Secret message uncovered!");
  };

  return (
    <div className="flex flex-col text-left py-1 pr-1 w-full relative">
      <div className={`p-1 rounded-3xl bg-gradient-to-br from-zinc-700 via-zinc-900 to-black border-4 border-zinc-950/90 shadow-2xl relative overflow-hidden ${theme.shadow}`}>
        
        {/* iPhone Outer simulated glossy gradient shine border */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none z-40 rounded-[22px]" />

        {/* --- SIMULATED IPHONE STATUS BAR --- */}
        <div className="bg-black/80 px-4 pt-2.5 pb-1 flex items-center justify-between text-[11px] font-mono text-zinc-350 z-30 relative select-none border-b border-white/5">
          <div className="flex items-center gap-1">
            <span className="font-bold tracking-tight text-white/95">{deviceTime}</span>
            <span className="text-[10px] text-zinc-500">GSM</span>
          </div>

          {/* SIMULATED DYNAMIC ISLAND PILL */}
          <motion.div 
            onClick={() => showIslandNotification("🐰 Coco: I'm listening to your heart, Peony!")}
            whileHover={{ scale: 1.05 }}
            className="absolute left-1/2 -translate-x-1/2 top-1.5 h-6 bg-black rounded-full border border-white/10 flex items-center justify-center px-3.5 shadow-md min-w-[130px] cursor-pointer"
          >
            <AnimatePresence mode="wait">
              {islandAlert ? (
                <motion.div
                  key="alert"
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="flex items-center gap-1.5 text-[8.5px] font-mono text-pink-300 uppercase tracking-widest font-black"
                >
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-pink-500"></span>
                  </span>
                  <span>{islandAlert}</span>
                </motion.div>
              ) : (
                <motion.div
                  key="default"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-[8.5px] text-zinc-300 font-bold uppercase tracking-widest"
                >
                  <span className="text-xs">🐰</span>
                  <span>COCO DOCK ACTIVE</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Wi-Fi & Battery Status indicators */}
          <div className="flex items-center gap-1 w-14 justify-end">
            <span className="text-[9.5px]" title={isOnline ? "Network Connected" : "Simulated Offline Mode"}>
              {isOnline ? "⚡" : "💤"}
            </span>
            <Wifi className="h-3 w-3 shrink-0" />
            <span className="text-[8.5px] text-zinc-400">100%</span>
            <span className="text-rose-400 shrink-0 select-none">💖</span>
          </div>
        </div>

        {/* --- IPHONE SCREEN PORT AREA --- */}
        <div className="bg-[#0c090e]/98 min-h-[310px] max-h-[380px] overflow-y-auto p-4 relative scrollbar-thin flex flex-col justify-between">
          
          {/* Ambient dynamic theme splash glow inside the screen */}
          <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-10 pointer-events-none ${theme.bgLight}`} />
          <div className="absolute bottom-12 left-0 w-24 h-24 blur-3xl rounded-full opacity-10 pointer-events-none bg-pink-900/10" />

          {/* Tab Screen Core content displays here */}
          <div className="flex-1 w-full pb-2.5">
            
            {/* VIEW 1: COCO INDOOR ASSISTANT DECK */}
            {activeTab === "assistant" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                {/* Simulated companion header info */}
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                    <Info className="h-3.5 w-3.5 text-zinc-500" />
                    <span>COCO ASSISTANT OS 19.4</span>
                  </div>
                  <span className="text-[9px] uppercase font-bold text-pink-400 bg-pink-950/50 border border-pink-500/20 px-2 py-0.5 rounded-full">
                    Active Companion
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-3 items-center">
                  
                  {/* Left Side: Touch Bouncing Bunny Graphic */}
                  <div className="col-span-4 flex flex-col items-center text-center">
                    <motion.div
                      onClick={(e) => handleShuffleReminder(e)}
                      animate={{
                        y: isCocoTapped ? [0, -18, 0] : [0, -8, 0],
                        scale: isCocoTapped ? [1, 1.15, 0.95, 1] : 1,
                        rotate: isCocoTapped ? [0, -10, 10, 0] : [0, 1.5, -1.5, 0]
                      }}
                      transition={{
                        y: isCocoTapped ? { duration: 0.45 } : { repeat: Infinity, duration: 2.8, ease: "easeInOut" },
                        scale: { duration: 0.45 },
                        rotate: { repeat: Infinity, duration: 4.5, ease: "easeInOut" }
                      }}
                      className="relative w-16 h-16 bg-pink-955/20 hover:bg-pink-955/35 rounded-full border border-pink-400/35 flex items-center justify-center cursor-pointer shadow-md group"
                      title="Tap Coco for stardust!"
                    >
                      {/* Floating hearts inside widget */}
                      <span className="absolute -top-1 -right-1 text-pink-400 text-[10px] animate-pulse">✨</span>
                      
                      {/* Bunny face SVG graphic */}
                      <svg className="w-10 h-10 text-pink-300 fill-pink-400/15 group-hover:scale-105 transition-transform" viewBox="0 0 64 64">
                        <path d="M22 6 C18 6, 16 14, 18 24 C20 34, 25 34, 25 24 C25 14, 26 6, 22 6 Z" />
                        <path d="M42 6 C46 6, 48 14, 46 24 C44 34, 39 34, 39 24 C39 14, 38 6, 42 6 Z" />
                        <ellipse cx="32" cy="40" rx="16" ry="14" />
                        <circle cx="32" cy="28" r="13" />
                        <circle cx="28" cy="26" r="1.5" className="fill-pink-950" />
                        <circle cx="36" cy="26" r="1.5" className="fill-pink-950" />
                        <circle cx="25" cy="29" r="2" className="fill-pink-500/40" />
                        <circle cx="39" cy="29" r="2" className="fill-pink-500/40" />
                        <path d="M31 29 L33 29 L32 30.5 Z" className="fill-pink-500" />
                        <path d="M30 32 Q32 34 34 32" fill="none" stroke="#be185d" strokeWidth="1" strokeLinecap="round" />
                      </svg>

                      <span className="absolute -bottom-1 bg-gradient-to-r from-pink-500 to-rose-450 text-[6.5px] uppercase font-mono px-1.5 py-0.5 rounded-full text-white font-black tracking-widest shadow">
                        Coco 🐰
                      </span>
                    </motion.div>
                    
                    <span className="text-[7.5px] font-mono text-zinc-500 mt-2.5 uppercase tracking-wide">
                      Tap dynamic face
                    </span>
                  </div>

                  {/* Right Side: Interactive Speech Bubble */}
                  <div className="col-span-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentReminder}
                        initial={{ opacity: 0, x: 5 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -5 }}
                        className="p-3 bg-zinc-900/60 border border-white/5 rounded-2xl min-h-[85px] flex flex-col justify-between relative"
                      >
                        <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-zinc-900/60 border-l border-b border-white/5 rotate-45 hidden sm:block" />
                        
                        <p className="font-serif text-[11px] leading-relaxed text-zinc-150 italic break-words">
                          "{currentReminder}"
                        </p>

                        <div className="mt-2 text-right">
                          <button
                            onClick={(e) => handleShuffleReminder(e)}
                            className="text-[8px] font-mono uppercase tracking-widest text-pink-400 hover:text-white transition-colors cursor-pointer border border-pink-500/10 bg-pink-950/20 px-2 py-0.5 rounded-md"
                          >
                            Another Advice 🍀
                          </button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                </div>

                {/* Quick Touch Interaction Panel (Apple Assist-Style starters) */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[8.5px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">
                    Suggested Quick-starters:
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={(e) => triggerConversationStarter(e, "smile")}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-serif rounded-xl text-zinc-250 cursor-pointer text-left flex items-center gap-1.5 border border-white/5 transition-all hover:scale-101"
                    >
                      <Smile className="h-3.5 w-3.5 text-amber-300" />
                      <span>Make me Smile 🌸</span>
                    </button>
                    <button
                      onClick={(e) => triggerConversationStarter(e, "status")}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-serif rounded-xl text-zinc-250 cursor-pointer text-left flex items-center gap-1.5 border border-white/5 transition-all hover:scale-101"
                    >
                      <Compass className="h-3.5 w-3.5 text-blue-300" />
                      <span>Garden Status 🌱</span>
                    </button>
                    <button
                      onClick={(e) => triggerConversationStarter(e, "compliment")}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-serif rounded-xl text-zinc-250 cursor-pointer text-left flex items-center gap-1.5 border border-white/5 transition-all hover:scale-101"
                    >
                      <HeartHandshake className="h-3.5 w-3.5 text-pink-300" />
                      <span>Tell Compliment ✨</span>
                    </button>
                    <button
                      onClick={(e) => triggerConversationStarter(e, "spell")}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-serif rounded-xl text-zinc-250 cursor-pointer text-left flex items-center gap-1.5 border border-white/5 transition-all hover:scale-101 animate-pulse-slow"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-orange-350" />
                      <span>Cast Gold Spell 🪄</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* VIEW 2: POST-IT BOARD STICKY SURFACE */}
            {activeTab === "postits" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2.5 h-full"
              >
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-400">
                    <StickyNote className="h-3.5 w-3.5 text-zinc-500" />
                    <span>SCATTERED MEMO DECKS ({stickies.length})</span>
                  </div>
                  <button
                    onClick={(e) => handleAddSticky(e)}
                    className="px-2 py-0.5 text-[8.5px] font-mono uppercase bg-pink-500/20 text-pink-300 border border-pink-400/30 rounded-md hover:bg-pink-400/30 transition-all cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="h-2.5 w-2.5" /> Pinned Post-it (+1)
                  </button>
                </div>

                {stickies.length === 0 ? (
                  <div className="border border-dashed border-white/5 rounded-xl p-5 text-center flex flex-col items-center justify-center min-h-[140px] bg-black/35">
                    <StickyNote className="h-6 w-6 text-zinc-600 mb-1" />
                    <p className="text-[10px] font-serif italic text-zinc-450 max-w-[210px] leading-relaxed">
                      "Pin glowing reminder notes. Drag them anywhere inside the smartphone touch display!"
                    </p>
                  </div>
                ) : (
                  <div className="relative w-full h-[190px] rounded-2xl border border-white/5 overflow-hidden bg-black/45 shadow-inner">
                    <AnimatePresence>
                      {stickies.map((st) => (
                        <motion.div
                          key={st.id}
                          drag
                          dragConstraints={{ left: 5, right: 180, top: 5, bottom: 95 }}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          className={`absolute p-2 rounded-lg border shadow-lg max-w-[120px] text-[9px] cursor-grab active:cursor-grabbing font-serif ${st.color} z-20`}
                          style={{ 
                            left: `${st.x}%`, 
                            top: `${st.y}%`,
                            touchAction: "none"
                          }}
                        >
                          <button
                            onClick={() => setStickies((prev) => prev.filter((s) => s.id !== st.id))}
                            className="absolute top-1 right-1 text-zinc-300 hover:text-white text-[7px]"
                          >
                            ✕
                          </button>
                          
                          <p className="p-0.5 leading-tight break-words pr-1.5 select-none font-serif text-[8.5px]">
                            {st.text}
                          </p>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
                
                <span className="text-[7.5px] font-mono text-zinc-500 text-center block uppercase tracking-wider leading-none">
                  ⚡ Drag post-its around to stack them seamlessly
                </span>
              </motion.div>
            )}

            {/* VIEW 3: SIMULATED DOCKSIDE CONTROLS (COMMAND CENTRE) */}
            {activeTab === "control" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className="pb-1.5 border-b border-white/5 flex justify-between items-center text-[11px] font-mono text-zinc-400">
                  <div className="flex items-center gap-1">
                    <Shield className="h-3.5 w-3.5 text-zinc-500" />
                    <span>COCO COMMAND SWITCH BOARD</span>
                  </div>
                  <span className="text-[9px] text-zinc-500 font-bold uppercase select-none">Sys Ops</span>
                </div>

                {/* Simulated Widget Tiles mapping key commands */}
                <div className="grid grid-cols-2 gap-2">
                  
                  {/* Trigger Hidden Appreciation Message Key */}
                  <button
                    onClick={(e) => dispatchHiddenMessageTrigger(e)}
                    className="p-2.5 rounded-2xl bg-gradient-to-br from-emerald-950/45 to-black hover:from-emerald-900/60 border border-emerald-500/25 text-left transition-all cursor-pointer group hover:scale-101"
                  >
                    <div className="flex items-center justify-between">
                      <Zap className="h-4 w-4 text-emerald-350" />
                      <span className="text-[7px] font-mono uppercase bg-emerald-500/20 text-emerald-300 px-1 py-0.2 rounded-md">Live</span>
                    </div>
                    <h5 className="text-[9.5px] font-bold text-emerald-200 mt-2 leading-tight uppercase font-mono">
                      Reveal Secret
                    </h5>
                    <p className="text-[8px] text-zinc-400 mt-0.5 leading-snug font-serif">
                      Instant Appreciation Letter trigger.
                    </p>
                  </button>

                  {/* Stardust Burst shower key */}
                  <button
                    onClick={(e) => {
                      triggerHeartBurst(e, 35, ["🌸", "💦", "💧", "🌈", "☀️", "🦋", "✨"]);
                      showIslandNotification("✨ Multi-starburst triggered!");
                    }}
                    className="p-2.5 rounded-2xl bg-gradient-to-br from-purple-950/45 to-black hover:from-purple-900/60 border border-purple-500/25 text-left transition-all cursor-pointer group hover:scale-101"
                  >
                    <div className="flex items-center justify-between">
                      <Sparkles className="h-4 w-4 text-purple-350" />
                      <span className="text-[7px] font-mono bg-purple-500/20 text-purple-300 px-1 py-0.2 rounded-md">35 Heart burst</span>
                    </div>
                    <h5 className="text-[9.5px] font-bold text-purple-200 mt-2 leading-tight uppercase font-mono">
                      Stardust Rain
                    </h5>
                    <p className="text-[8px] text-zinc-400 mt-0.5 leading-snug font-serif">
                      Scatter colorful micro-particles instantly.
                    </p>
                  </button>

                  {/* Free currency spawner coin generator */}
                  <button
                    onClick={(e) => {
                      triggerHeartBurst(e, 14, ["🪙", "⭐"]);
                      addCoins(25);
                      showIslandNotification("🪙 Coco sent +25 Coins!");
                    }}
                    className="p-2.5 rounded-2xl bg-gradient-to-br from-amber-950/45 to-black hover:from-amber-900/60 border border-amber-500/25 text-left transition-all cursor-pointer group hover:scale-101"
                  >
                    <div className="flex items-center justify-between">
                      <Gift className="h-4 w-4 text-amber-300" />
                      <span className="text-[7px] font-mono bg-amber-500/20 text-amber-305 px-1 py-0.2 rounded-md">+25c</span>
                    </div>
                    <h5 className="text-[9.5px] font-bold text-amber-250 mt-2 leading-tight uppercase font-mono">
                      Spawn Gift
                    </h5>
                    <p className="text-[8px] text-zinc-400 mt-0.5 leading-snug font-serif">
                      Coco's allowance for sweet garden soil.
                    </p>
                  </button>

                  {/* Signal mode offline toggle to test local client */}
                  <button
                    onClick={() => {
                      setIsOnline(!isOnline);
                      showIslandNotification(isOnline ? "💤 Battery Saving Mode" : "🛜 Live Network restored!");
                    }}
                    className="p-2.5 rounded-2xl bg-gradient-to-br from-blue-950/45 to-black hover:from-blue-900/60 border border-blue-500/25 text-left transition-all cursor-pointer group hover:scale-101"
                  >
                    <div className="flex items-center justify-between">
                      <Volume2 className="h-4 w-4 text-blue-300" />
                      <span className="text-[7px] font-mono bg-blue-500/20 text-blue-300 px-1 py-0.2 rounded-md">Toggle</span>
                    </div>
                    <h5 className="text-[9.5px] font-bold text-blue-200 mt-2 leading-tight uppercase font-mono">
                      Safe Sleep mode
                    </h5>
                    <p className="text-[8px] text-zinc-400 mt-0.5 leading-snug font-serif">
                      {isOnline ? "Tap to sleep companion." : "Back to online live broadcast."}
                    </p>
                  </button>

                </div>

                {/* System Shortcut Sync Toggles */}
                <div className="space-y-1 pt-1.5 border-t border-white/5">
                  <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest font-black block">
                    Fast Theme Sync:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: "Peaceful", icon: "🕊️", col: "hover:border-pink-500/40" },
                      { id: "Calm", icon: "😌", col: "hover:border-teal-500/40" },
                      { id: "Happy", icon: "😊", col: "hover:border-amber-500/40" },
                      { id: "Sad", icon: "😢", col: "hover:border-blue-500/40" },
                      { id: "Energetic", icon: "⚡", col: "hover:border-violet-500/40" },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => {
                          changeMood(m.id);
                          showIslandNotification(`🕊️ Theme changed to ${m.id}`);
                        }}
                        className={`px-2 py-1 text-[9px] font-mono bg-zinc-900 border ${state.currentMood === m.id ? "border-pink-400/70 text-pink-300 bg-pink-950/20" : "border-white/5 text-zinc-400"} rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer flex items-center gap-1 ${m.col}`}
                      >
                        <span>{m.icon}</span>
                        <span>{m.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </motion.div>
            )}

          </div>

          {/* --- BRAND NEW PHONE BOTTOM NAVIGATION BAR --- */}
          {/* Styled strictly like an elegant iPhone Assistive Navigation Menu */}
          <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between relative bg-black/50 p-1.5 rounded-2xl z-30 select-none">
            
            {/* Dock pills switcher */}
            <div className="grid grid-cols-3 gap-1 w-full relative">
              
              {/* Button 1: Coco Face */}
              <button
                onClick={() => setActiveTab("assistant")}
                className={`py-1.5 flex flex-col items-center justify-center rounded-xl transition-all cursor-pointer ${
                  activeTab === "assistant" 
                    ? `bg-zinc-850 border border-white/10 ${theme.textPrimary}` 
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <div className="relative">
                  <span className="text-sm select-none">🐰</span>
                  {activeTab !== "assistant" && (
                    <span className="absolute -top-1 -right-1 flex h-1.5 w-1.5 rounded-full bg-pink-500" />
                  )}
                </div>
                <span className="text-[7.5px] font-mono uppercase tracking-widest font-black mt-0.5">
                  Assistant
                </span>
              </button>

              {/* Button 2: Sticky Notes Organization */}
              <button
                onClick={() => setActiveTab("postits")}
                className={`py-1.5 flex flex-col items-center justify-center rounded-xl transition-all cursor-pointer ${
                  activeTab === "postits" 
                    ? `bg-zinc-850 border border-white/10 ${theme.textPrimary}` 
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <StickyNote className="h-4.5 w-4.5" />
                  {stickies.length > 0 && (
                    <span className="absolute -top-1 -right-1 text-[7px] font-sans font-bold bg-pink-500 text-white px-1 rounded-full leading-none">
                      {stickies.length}
                    </span>
                  )}
                </div>
                <span className="text-[7.5px] font-mono uppercase tracking-widest font-black mt-0.5">
                  Post-its
                </span>
              </button>

              {/* Button 3: iOS Commands Center */}
              <button
                onClick={() => setActiveTab("control")}
                className={`py-1.5 flex flex-col items-center justify-center rounded-xl transition-all cursor-pointer ${
                  activeTab === "control" 
                    ? `bg-zinc-850 border border-white/10 ${theme.textAccent}` 
                    : "text-zinc-500 hover:text-zinc-200"
                }`}
              >
                <Zap className="h-4 w-4" />
                <span className="text-[7.5px] font-mono uppercase tracking-widest font-black mt-0.5">
                  Controls
                </span>
              </button>

            </div>

          </div>

          {/* SIMULATED BOTTOM SWIPE INDICATOR HOME BAR */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-20 h-1 bg-zinc-650 rounded-full opacity-60 z-30 select-nonepointer-events-none" />

        </div>

      </div>
    </div>
  );
}
