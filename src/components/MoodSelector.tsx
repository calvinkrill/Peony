import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useGarden } from "./GardenContext";
import { MOODS_DATA, getMoodTheme } from "../lib/moodConfig";
import { Sparkles, Heart, HelpCircle, Flame, Calendar, Music } from "lucide-react";
import { triggerHeartBurst } from "./FloatingHearts";

export default function MoodSelector() {
  const { state, changeMood } = useGarden();
  const currentMood = state.currentMood || "Peaceful";
  const [showAdvice, setShowAdvice] = useState(true);
  const activeMoodDetail = MOODS_DATA[currentMood] || MOODS_DATA.Peaceful;
  const theme = getMoodTheme(currentMood);

  const handleMoodSelect = (e: React.MouseEvent, moodId: string) => {
    triggerHeartBurst(e, 10, ["💖", "✨", MOODS_DATA[moodId]?.emoji || "🌸"]);
    changeMood(moodId);
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left">
      
      {/* Dynamic Theme Glow Box */}
      <div 
        className={`p-5 rounded-2xl border transition-all duration-700 relative overflow-hidden ${theme.bgCard}`}
        style={{
          boxShadow: `0 10px 30px -10px ${activeMoodDetail.glowColor || "rgba(244, 63, 126, 0.2)"}`
        }}
      >
        {/* Decorative backdrop particle glow */}
        <div 
          className="absolute -right-16 -top-16 w-36 h-36 rounded-full opacity-30 blur-3xl transition-all duration-700" 
          style={{ backgroundColor: activeMoodDetail.glowColor }}
        />
        
        {/* Header greeting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-pulse">🌈</span>
            <div>
              <h3 className={`font-serif text-base font-bold flex items-center gap-1.5 ${theme.textHeading}`}>
                Peony's Mood Companion
              </h3>
              <p className={`text-[10px] font-mono uppercase tracking-widest ${theme.textPrimary}`}>
                Adapt the digital sanctuary to your heart
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-black/30 border border-white/5 rounded-xl px-3 py-1.5 self-start sm:self-auto text-xs">
            <Calendar className={`h-3 w-3 ${theme.textPrimary}`} />
            <span className="font-mono text-[10px] text-zinc-300 font-bold uppercase">
              Today: {new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" })}
            </span>
          </div>
        </div>

        {/* The Selected Mood Hero Presentation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMood}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
            className={`p-4 rounded-xl border ${activeMoodDetail.bgGradient} relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4`}
          >
            <div className="flex items-start gap-4">
              <span className="text-4xl bg-black/30 p-3 rounded-2xl border border-white/5 shadow-inner leading-none select-none">
                {activeMoodDetail.emoji}
              </span>

              <div className="space-y-1">
                <span className="text-[9px] font-mono uppercase tracking-widest text-white/75 font-bold block">
                  Logged State
                </span>
                <h4 className={`text-xl font-serif font-black tracking-tight ${activeMoodDetail.textColor}`}>
                  Feeling {activeMoodDetail.label}
                </h4>
                <p className="text-xs leading-relaxed font-serif italic pr-4 max-w-xl text-zinc-100">
                  "{activeMoodDetail.cocoQuote}"
                </p>
              </div>
            </div>

            {/* Synthesizer indicator */}
            <div className="bg-black/40 p-3 rounded-xl border border-white/5 flex flex-col gap-1 md:max-w-[200px]">
              <div className={`flex items-center gap-1.5 font-mono text-[9px] uppercase font-black ${theme.textPrimary}`}>
                <Music className="h-3 w-3 animate-spin" /> {activeMoodDetail.musicalStyle}
              </div>
              <p className="text-[9px] font-serif leading-snug text-zinc-300">
                {activeMoodDetail.chordDesc}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Personalized Affirmations & Comfort Advice */}
        <AnimatePresence>
          {showAdvice && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 pt-4 border-t border-white/10 relative z-10 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-mono uppercase tracking-widest font-black flex items-center gap-1 ${theme.textPrimary}`}>
                  <Sparkles className="h-3 w-3" /> Comfort Actions for You
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {activeMoodDetail.customAdvice.map((advice, idx) => (
                  <motion.div
                    initial={{ y: 5, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    key={idx}
                    className="p-2.5 bg-black/25 border border-white/5 hover:border-white/10 rounded-lg text-[11px] leading-relaxed font-serif flex items-start gap-2 transition-all text-zinc-200"
                  >
                    <span className={`${theme.textPrimary} select-none`}>💐</span>
                    <span>{advice}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mood Entry Grid */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className={`text-[11px] font-mono uppercase tracking-widest font-bold ${theme.textPrimary}`}>
            Interactive Check-In Grid
          </span>
          <span className="text-[10px] font-mono text-zinc-450">
            Tap a mood to switch room colors & chords!
          </span>
        </div>

        {/* Responsive dual layouts: Grid template adapts beautifully */}
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-5 gap-2.5">
          {Object.values(MOODS_DATA).map((innerMood) => {
            const isActive = innerMood.id === currentMood;
            const innerTheme = getMoodTheme(innerMood.id);
            return (
              <button
                key={innerMood.id}
                onClick={(e) => handleMoodSelect(e, innerMood.id)}
                className={`py-3.5 px-2 rounded-xl flex flex-col items-center justify-center gap-1.5 transition-all outline-none border text-center cursor-pointer relative overflow-hidden group ${
                  isActive
                    ? `bg-gradient-to-br from-neutral-900 via-rose-955 to-${innerTheme.primary === "pink" ? "rose" : innerTheme.primary}-950 border-${innerTheme.primary === "pink" ? "pink" : innerTheme.primary}-400/60 shadow-lg scale-102`
                    : `bg-black/20 hover:bg-black/40 border-white/5`
                }`}
              >
                {isActive && (
                  <div className="absolute top-1 right-1 flex h-2 w-2">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-${innerTheme.primary === "pink" ? "pink" : innerTheme.primary}-400`}></span>
                    <span className={`relative inline-flex rounded-full h-2 w-2 bg-${innerTheme.primary === "pink" ? "pink" : innerTheme.primary}-500`}></span>
                  </div>
                )}
                
                {/* Bigger Emoji with hover animation */}
                <span className="text-2.5xl group-hover:scale-115 transition-transform duration-200">
                  {innerMood.emoji}
                </span>

                <span className={`text-[11px] font-mono font-bold tracking-tight ${
                  isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                }`}>
                  {innerMood.label}
                </span>
                
                {/* Micro accent block */}
                <div 
                  className={`w-6 h-0.5 rounded-full transition-all mt-0.5 ${
                    isActive ? `bg-${innerTheme.primary === "pink" ? "pink" : innerTheme.primary}-400` : "bg-transparent group-hover:bg-rose-450/30"
                  }`} 
                />
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
